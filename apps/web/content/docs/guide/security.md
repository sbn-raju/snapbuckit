# Authentication & Security

Snapbuckit keeps your AWS keys on the server. Deciding who may upload, and what, is up to you.

## Protect the endpoint

::: danger The router does not authenticate requests
`apiKey` is sent as the `Authorization` header, but `createUploadRouter()` never checks it. Without your own middleware, anyone who can reach the endpoint can upload to your bucket.
:::

Put your authentication middleware in front of the router:

```ts
import type { RequestHandler } from "express";

const requireUser: RequestHandler = async (req, res, next) => {
  const token = req.get("authorization");

  // Replace verifyToken with your own session or JWT check
  if (!token || !(await verifyToken(token))) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }
  next();
};

app.use("/api/upload", requireUser, createUploadRouter({ /* ... */ }));
```

Then pass the signed-in user's token from the frontend:

```ts
init({
  endpoint: "https://api.example.com/api/upload",
  apiKey: userToken
});
```

- The value is sent exactly as given. Include the `Bearer ` prefix yourself if your backend expects one.
- Call `init()` again when the token changes. The new settings replace the old ones.
- Don't use a shared secret here. Anything in browser code can be read by your users.

## Validate uploads

The router checks only that `fileName` and `contentType` are present. It doesn't limit types, sizes or folders. You can reject requests before they reach it:

```ts
const allowedTypes = ["image/png", "image/jpeg", "image/webp"];
const allowedFolders = ["avatars", "invoices"];

const validateUpload: RequestHandler = (req, res, next) => {
  const { contentType, folder } = req.body ?? {};

  if (!allowedTypes.includes(contentType) || !allowedFolders.includes(folder)) {
    res.status(400).json({ message: "Upload not allowed" });
    return;
  }
  next();
};

app.use("/api/upload", requireUser, validateUpload, createUploadRouter({ /* ... */ }));
```

These values come from the browser, so they show what the client claims, not what the file contains. If that matters for your app, inspect the object after upload.

## About pre-signed URLs

- Each URL allows a `PUT` to one object key.
- It expires after **60 seconds**. This isn't configurable.
- It isn't single-use. Until it expires, anyone holding it can upload to that key again, so don't log or share it.

## Before you deploy

- Authentication middleware runs before the router
- File types and folders are restricted
- The IAM user has only `s3:PutObject`, on this bucket
- CORS origins list your real domains, not `*`
- AWS keys are in environment variables and not in Git
