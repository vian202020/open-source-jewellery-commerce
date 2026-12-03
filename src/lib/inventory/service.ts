import { InventoryMovementType, Prisma, PrismaClient } from "@prisma/client";

type DbClient = PrismaClient | Prisma.TransactionClient;

export class InventoryError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "InventoryError";
  }
}

/**
 * Apply a physical stock receipt or adjustment.
 * A negative delta is rejected if it would reduce on-hand below reserved stock.
 * The balance update and immutable movement record commit together.
 */
export async function changeOnHand(
  db: PrismaClient,
  input: {
    variantId: string;
    locationId: string;
    delta: number;
    reason: string;
    actorId?: string;
    idempotencyKey?: string;
    type?: "RECEIPT" | "ADJUSTMENT" | "RETURN";
  },
) {
  if (!Number.isInteger(input.delta) || input.delta === 0) {
    throw new InventoryError("Stock delta must be a non-zero integer.");
  }
  if (!input.reason.trim()) throw new InventoryError("A reason is required.");

  return db.$transaction(async (tx) => {
    const existingMovement = input.idempotencyKey
      ? await tx.inventoryMovement.findUnique({ where: { idempotencyKey: input.idempotencyKey } })
      : null;
    if (existingMovement) return existingMovement;

    const level = await tx.inventoryLevel.findUnique({
      where: { variantId_locationId: { variantId: input.variantId, locationId: input.locationId } },
    });
    if (!level) {
      if (input.delta < 0) throw new InventoryError("Cannot reduce stock before an opening balance exists.");
      await tx.inventoryLevel.create({
        data: { variantId: input.variantId, locationId: input.locationId, onHand: input.delta, reserved: 0 },
      });
    } else {
      const nextOnHand = level.onHand + input.delta;
      if (nextOnHand < level.reserved) {
        throw new InventoryError("Adjustment would reduce stock below the reserved quantity.");
      }
      const updated = await tx.inventoryLevel.updateMany({
        where: {
          id: level.id,
          onHand: level.onHand,
          reserved: level.reserved,
        },
        data: { onHand: { increment: input.delta } },
      });
      if (updated.count !== 1) throw new InventoryError("Stock changed concurrently. Please retry.");
    }

    return tx.inventoryMovement.create({
      data: {
        variantId: input.variantId,
        locationId: input.locationId,
        type: (input.type ?? (input.delta > 0 ? "RECEIPT" : "ADJUSTMENT")) as InventoryMovementType,
        quantity: input.delta,
        reason: input.reason.trim(),
        actorId: input.actorId,
        idempotencyKey: input.idempotencyKey,
      },
    });
  }, { isolationLevel: Prisma.TransactionIsolationLevel.Serializable });
}

/** Reserve available stock for a pending order. */
export async function reserveStock(
  db: PrismaClient,
  input: { variantId: string; locationId: string; quantity: number; reference: string; actorId?: string; idempotencyKey: string },
) {
  if (!Number.isInteger(input.quantity) || input.quantity <= 0) throw new InventoryError("Reservation quantity must be positive.");
  return db.$transaction(async (tx) => {
    const prior = await tx.inventoryMovement.findUnique({ where: { idempotencyKey: input.idempotencyKey } });
    if (prior) return prior;

    const level = await tx.inventoryLevel.findUnique({
      where: { variantId_locationId: { variantId: input.variantId, locationId: input.locationId } },
    });
    if (!level) throw new InventoryError("No stock record exists for this SKU and location.");
    const changed = await tx.inventoryLevel.updateMany({
      where: {
        id: level.id,
        onHand: level.onHand,
        reserved: level.reserved,
      },
      data: { reserved: { increment: input.quantity } },
    });
    if (changed.count !== 1 || level.onHand - level.reserved < input.quantity) {
      throw new InventoryError("Insufficient available stock or concurrent stock change.");
    }
    return tx.inventoryMovement.create({
      data: {
        variantId: input.variantId,
        locationId: input.locationId,
        type: "RESERVATION",
        quantity: input.quantity,
        reference: input.reference,
        reason: "Order stock reservation",
        actorId: input.actorId,
        idempotencyKey: input.idempotencyKey,
      },
    });
  }, { isolationLevel: Prisma.TransactionIsolationLevel.Serializable });
}

/** Release previously reserved stock when an order is cancelled or expires. */
export async function releaseStock(
  db: PrismaClient,
  input: { variantId: string; locationId: string; quantity: number; reference: string; actorId?: string; idempotencyKey: string },
) {
  if (!Number.isInteger(input.quantity) || input.quantity <= 0) throw new InventoryError("Release quantity must be positive.");
  return db.$transaction(async (tx) => {
    const prior = await tx.inventoryMovement.findUnique({ where: { idempotencyKey: input.idempotencyKey } });
    if (prior) return prior;

    const level = await tx.inventoryLevel.findUnique({
      where: { variantId_locationId: { variantId: input.variantId, locationId: input.locationId } },
    });
    if (!level || level.reserved < input.quantity) throw new InventoryError("Reserved quantity is insufficient to release.");
    const changed = await tx.inventoryLevel.updateMany({
      where: { id: level.id, reserved: level.reserved },
      data: { reserved: { decrement: input.quantity } },
    });
    if (changed.count !== 1) throw new InventoryError("Stock changed concurrently. Please retry.");
    return tx.inventoryMovement.create({
      data: {
        variantId: input.variantId,
        locationId: input.locationId,
        type: "RELEASE",
        quantity: input.quantity,
        reference: input.reference,
        reason: "Order reservation released",
        actorId: input.actorId,
        idempotencyKey: input.idempotencyKey,
      },
    });
  }, { isolationLevel: Prisma.TransactionIsolationLevel.Serializable });
}
