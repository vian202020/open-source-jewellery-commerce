# Localization and Language Support

## Supported locales
- English: en (default)
- Tamil: ta
- Hindi: hi

## Implementation rules
- Use locale-aware routes, for example /en, /ta and /hi.
- Keep interface strings in locale dictionaries; do not hard-code customer-facing text in components.
- Use stable translation keys and a fallback locale for missing non-critical strings.
- Product names and descriptions may have locale-specific fields; preserve original source content.
- Format dates, numbers and INR prices using locale-aware formatters.
- Ensure Tamil and Devanagari fonts render correctly on supported devices.
- Translate validation messages, empty states, accessibility labels, transactional messages and legal/help content before launch.

## Quality assurance
- No untranslated keys in production builds.
- Language switcher preserves the current page where possible.
- Search accepts input in all three languages and supports transliteration only when explicitly implemented.
- Human review is required for product claims, payment, delivery, privacy and return-policy translations.
