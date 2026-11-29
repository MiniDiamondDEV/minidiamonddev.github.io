# Security Policy

Found a security problem with minidiamonddev.github.io? Please **do not open a public issue**.
Report it privately: [Report a vulnerability](https://github.com/MiniDiamondDEV/minidiamonddev.github.io/security/advisories/new).

## How the site is protected
- Fully static (GitHub Pages): no server, database, logins, or API keys.
- Strict Content-Security-Policy: only scripts from this site can run.
- No third-party scripts or CDNs; the animation library is self-hosted in `js/vendor/`.
- Announcement text from `data/announcements.json` is HTML-escaped and only `https://` links are allowed.
- External links open with `noopener noreferrer`; the page refuses to be framed.

## Rules for contributors
- Never commit API keys, tokens, or passwords. Anything in this repo is public.
- Don't add inline `<script>` tags or `onclick=` attributes (CSP blocks them); put code in `js/`.
