# webpage
Welcome to my website! I am still not entirely sure about the vision for this; it should essentially just be a portfolio with a little extra on top. Check out <https://sithindu.com> to explore it!

As a note to self: The site is configured for static export (`src/next.config.mjs`) and Cloudflare deployment (`src/wrangler.jsonc`). From the `src` subfolder:
- `npm run dev` to run locally in dev mode
- `npm run build` to build the static site into `src/out`
- `npm run deploy` to build and deploy to Cloudflare Workers Static Assets (`sithindu.com`)
