import Link from "next/link";

const categories = [
  { title: "Earrings", detail: "Everyday and statement styles" },
  { title: "Necklaces", detail: "Layered, minimal and classic" },
  { title: "Bracelets", detail: "Finishing touches for every look" },
  { title: "Rings", detail: "Small details, lasting style" },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#fbf8fc] text-[#302638]">
      <div className="bg-[#eee5f2] px-4 py-2 text-center text-xs tracking-wide">
        Thoughtful details. Everyday elegance.
      </div>
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-6">
        <Link href="/" className="text-xl font-semibold tracking-[0.12em] text-[#74547f]">
          PREMIUM LAVENDER
        </Link>
        <nav className="flex items-center gap-5 text-sm" aria-label="Main navigation">
          <a href="#categories" className="hover:text-[#845d91]">Collections</a>
          <a href="#featured" className="hover:text-[#845d91]">New arrivals</a>
          <button type="button" className="rounded-full border border-[#d9c9df] px-3 py-2">
            EN / தமிழ் / हिन्दी
          </button>
        </nav>
      </header>

      <section className="mx-auto grid max-w-6xl gap-8 px-5 pb-16 pt-10 md:grid-cols-[1.1fr_0.9fr] md:items-center md:py-20">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#8b6b96]">
            A little luxury, every day
          </p>
          <h1 className="max-w-xl text-4xl font-semibold leading-tight md:text-6xl">
            Jewellery that makes every day feel special.
          </h1>
          <p className="mt-5 max-w-lg leading-7 text-[#766c7b]">
            Discover thoughtfully selected pieces in timeless gold and silver tones.
          </p>
          <a href="#categories" className="mt-8 inline-flex rounded-full bg-[#765582] px-7 py-3 text-sm font-medium text-white hover:bg-[#60436c]">
            Explore the collection
          </a>
        </div>
        <div className="flex min-h-64 items-center justify-center rounded-[2rem] border border-[#e8ddea] bg-gradient-to-br from-[#f0e7f3] to-[#e5d6eb] p-8 text-center">
          <div>
            <div className="text-6xl text-[#9676a1]" aria-hidden="true">✧</div>
            <p className="mt-3 text-sm tracking-[0.2em] text-[#765582]">PREMIUM LAVENDER</p>
            <p className="mt-2 text-xs text-[#8b7b91]">Your product photography will appear here</p>
          </div>
        </div>
      </section>

      <section id="categories" className="mx-auto max-w-6xl px-5 py-12">
        <div className="mb-7 flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#8b6b96]">Find your style</p>
            <h2 className="mt-2 text-2xl font-semibold">Shop by category</h2>
          </div>
          <span className="text-sm text-[#8b6b96]">Coming soon</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <article key={category.title} className="rounded-2xl border border-[#eadfec] bg-white p-6">
              <div className="mb-8 flex h-24 items-center justify-center rounded-xl bg-[#f4edf6] text-3xl text-[#9a7ba4]" aria-hidden="true">✧</div>
              <h3 className="font-medium">{category.title}</h3>
              <p className="mt-1 text-sm text-[#817586]">{category.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="featured" className="mx-auto max-w-6xl px-5 py-14">
        <div className="rounded-3xl bg-[#eee5f2] px-6 py-12 text-center md:px-12">
          <h2 className="text-2xl font-semibold">A collection worth discovering</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#766c7b]">
            { "The catalogue is being prepared. Product cards, live prices and stock status will connect here in the next development step." }
          </p>
        </div>
      </section>
      <footer className="border-t border-[#eadfec] px-5 py-8 text-center text-xs text-[#887b8e]">
        © {new Date().getFullYear()} Premium Lavender. All rights reserved.
      </footer>
    </main>
  );
}
