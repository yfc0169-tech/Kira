# Kira 的英语乐园 — notes for maintainers

Offline web app (PWA) for a 3rd-grader learning English words, served by GitHub Pages from `main` at
https://yfc0169-tech.github.io/Kira/ (path is case-sensitive). Installed on iPad via Safari → 添加到主屏幕.

- English only, for Kira only. Words come from photos of her textbook pages (10 words per page = one lesson).
- Each lesson has 8 steps; any word answered wrong comes back later in the same step until every word is right. Ends with the balloon game.
- Lesson data is inlined in `index.html` as `window.LESSONS=[...]`: `{id, unit, title, page, words:\`word|pos|中文|book sentence with [form]\`, story:{en (with [word] marks), zh}}`.
- Star shop (🎁 商店): source `tools/shop.js`, inlined in `index.html` (search `window.SHOP=`). State key `kira.shop`; stars are in `kira.v1`.
- After any change, change the cache name `C` in `sw.js` so installed iPads update, test in a Playwright iPad device, then push to `main`.
