---
'vite-plugin-static-copy': minor
---

Add the `noErrorOnMissing` target option. A target with `noErrorOnMissing: true` copies nothing while its `src` matches no file, instead of failing the build (or logging an error in the dev server); the other targets are still copied and the console output stays on. Unlike `silent`, it applies to a single target.

```js
viteStaticCopy({
  targets: [
    // copied when the project has an assets folder, skipped otherwise
    { src: 'src/assets/**/*', dest: 'assets', noErrorOnMissing: true },
    { src: 'src/fonts/**/*', dest: 'fonts' },
  ],
})
```
