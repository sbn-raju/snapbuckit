# Installation

The browser client and the Express router ship in one package, `snapbuckit`. If your frontend and backend are separate projects, install it in both.

## Frontend

::: code-group

```bash [npm]
npm install snapbuckit
```

```bash [yarn]
yarn add snapbuckit
```

```bash [pnpm]
pnpm add snapbuckit
```

:::

## Backend

The setup guide also uses `express`, `cors` and `dotenv`, so install them if you don't have them yet.

::: code-group

```bash [npm]
npm install snapbuckit express cors dotenv
```

```bash [yarn]
yarn add snapbuckit express cors dotenv
```

```bash [pnpm]
pnpm add snapbuckit express cors dotenv
```

:::

## Imports

| Where | Import from | Exports |
| --- | --- | --- |
| Browser | `snapbuckit` | `init`, `uploadFile` |
| Server | `snapbuckit/server` | `createUploadRouter` |

The AWS SDK and Express are installed with the package, but only `snapbuckit/server` loads them. Import from `snapbuckit` in browser code and they stay out of your bundle.

## Requirements

- **Node.js 20 or later** on the server, which current releases of the AWS SDK require.
- **TypeScript** is optional. Type definitions are included for both entry points.

Both entry points ship ES module and CommonJS builds, so `import` and `require` both work:

```js
const { createUploadRouter } = require("snapbuckit/server");
```
