# Online Gaming Arena

Student-made static site about online gaming, esports, streaming, and multiplayer communities.

## How to Run
```
cd online-gaming-arena
npm install
npm run docs:dev
```

## How to Build
```
npm run docs:build
```

## How to Publish

### Netlify
- Push to GitHub
- Import repo in Netlify
- Build command: `npm run docs:build`
- Publish dir: `.vitepress/dist`

### GitHub Pages
- Build site (`npm run docs:build`)
- Upload `.vitepress/dist` contents to gh-pages branch
