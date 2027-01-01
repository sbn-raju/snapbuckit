# Backend Setup

`snapbuckit/server` gives you an Express router that returns pre-signed S3 upload URLs.

## 1. Create an IAM user

Create an IAM user for uploads and attach this policy. `s3:PutObject` is the only permission the router needs.

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": "s3:PutObject",
      "Resource": "arn:aws:s3:::your-bucket-name/*"
    }
  ]
}
```

## 2. Set environment variables

Add a `.env` file to your server project, and keep it out of version control:

```ini
PORT=3000
AWS_REGION=us-east-1
AWS_BUCKET=your-bucket-name
AWS_ACCESS_KEY_ID=your-access-key-id
AWS_SECRET_ACCESS_KEY=your-secret-access-key
```

::: info Use long-lived access keys
The router has no option for a session token, so temporary AWS credentials (for example from STS or SSO) won't work.
:::

## 3. Mount the router

```ts
import "dotenv/config";
import express from "express";
import cors from "cors";
import { createUploadRouter } from "snapbuckit/server";

const app = express();

// Let your frontend call this server
app.use(cors({
  origin: ["http://localhost:5173", "https://your-production-app.com"]
}));

// Must come before the upload router
app.use(express.json());

app.use(
  "/api/upload",
  createUploadRouter({
    bucket: process.env.AWS_BUCKET!,
    region: process.env.AWS_REGION!,
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!
  })
);

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Listening on port ${port}`));
```

::: warning Order matters
Register `express.json()` before the router. Otherwise every request fails with `400` and `Request body missing.`
:::

## 4. Check that it works

```bash
curl -X POST http://localhost:3000/api/upload \
  -H "Content-Type: application/json" \
  -d '{"fileName":"hello.txt","contentType":"text/plain"}'
```

You should get back JSON containing `uploadUrl` and `fileUrl`. This shows the router is running, but not that your AWS keys are valid: S3 checks those when the file is uploaded.

## Next steps

- [Configure CORS on your bucket](./s3-cors-policy)
- [Protect the endpoint](./security) before you deploy
