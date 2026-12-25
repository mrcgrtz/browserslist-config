# browserslist-config-mrcgrtz

[![test](https://github.com/mrcgrtz/browserslist-config/actions/workflows/test.yml/badge.svg)](https://github.com/mrcgrtz/browserslist-config/actions/workflows/test.yml)
[![license](https://img.shields.io/npm/l/browserslist-config-mrcgrtz)](./LICENSE.md)
[![npm version](https://img.shields.io/npm/v/browserslist-config-mrcgrtz)](https://www.npmjs.com/package/browserslist-config-mrcgrtz)
[![npm downloads](https://img.shields.io/npm/dt/browserslist-config-mrcgrtz)](https://www.npmjs.com/package/browserslist-config-mrcgrtz)

> Shared [Browserslist](https://browsersl.ist/) config by [mrcgrtz](https://github.com/mrcgrtz), optimized for modern web sites.

This package provides a consistent set of target browsers for use across all my personal projects—ideal for tools like Autoprefixer, Babel, or PostCSS.

It will be updated whenever necessary, but probably not too often.

## Installation

```sh
npm install --save-dev browserslist-config-mrcgrtz
```

## Usage

In your `package.json`:

```diff
diff --git a/package.json b/package.json
index 2ecef3d..260838f 100644
--- a/package.json
+++ b/package.json
@@ -5,6 +5,7 @@
   "keywords": [
     "website"
   ],
+  "browserslist": "extends browserslist-config-mrcgrtz",
   "license": "MIT",
   "main": "index.js"
```

Or in a `.browserslistrc` file:

```text
extends browserslist-config-mrcgrtz
```

Check out the `browserslist` documentation for more info on [sharing configurations](https://github.com/browserslist/browserslist#shareable-configs).

## Target Browsers

This configuration targets browsers that support the [Baseline Widely available](https://web.dev/baseline) feature set, plus every browser with more than 0.2% usage in Germany and the current Firefox ESR. Dead browsers, Internet Explorer and Opera Mini are excluded.

```text
baseline widely available
> 0.2% in DE
Firefox ESR
not dead
not op_mini all
```

* `Firefox ESR` is currently already part of Baseline Widely available, but is kept explicitly so enterprise users stay covered regardless of release timing.
* Opera Mini is excluded because it supports almost no modern CSS or JavaScript features and would cause linters to flag nearly everything.
* The tests make sure the resolved list covers at least 90% of users in Germany.

Requires `browserslist` 4.26.0 or newer (for the `baseline` query).

To inspect the resolved list, run:

```sh
npx browserslist
```

## Use Cases

This configuration is compatible with tools like:

* Autoprefixer (`postcss`)
* Babel (`@babel/preset-env`)
* `eslint-plugin-compat`
* `stylelint-no-unsupported-browser-features`
* Modern build tools like Vite, webpack, Parcel, etc.

## License

MIT © [Marc Görtz](https://marcgoertz.de/)
