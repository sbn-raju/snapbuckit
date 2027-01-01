# Backend API

The `snapbuckit/server` entry point exports the `createUploadRouter` function and the `ConnectifyConfig` type.

## `createUploadRouter()`

Creates an Express router that returns pre-signed S3 upload URLs.

```ts
function createUploadRouter(config: ConnectifyConfig): express.Router;
```

### `ConnectifyConfig`

| Property | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `bucket` | `string` | Yes | S3 bucket name. |
| `region` | `string` | Yes | The bucket's AWS region, such as `us-east-1`. |
| `accessKeyId` | `string` | Yes | Access key ID of an IAM user with `s3:PutObject`. |
| `secretAccessKey` | `string` | Yes | Secret access key of the same IAM user. |

### Example

```ts
import { createUploadRouter } from "snapbuckit/server";

app.use(express.json());
app.use("/api/upload", requireUser, createUploadRouter({
  bucket: "my-app-storage",
  region: "us-west-2",
  accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!
}));
```

`requireUser` stands for your own [authentication middleware](../guide/security). The router has none.

## HTTP endpoint

The router handles `POST` at the path where you mount it. `snapbuckit` calls it for you, but any HTTP client can.

### Request

```ts
interface SignedUrlBody {
  fileName: string;     // original file name
  contentType: string;  // MIME type, such as image/png
  folder?: string;      // optional key prefix
}
```

### Response

`200 OK`

```ts
interface SignedUrlResponse {
  uploadUrl: string; // send a PUT here within 60 seconds
  fileUrl: string;   // the object's address after upload
}
```

If you call the endpoint yourself, send the raw file as the `PUT` body, with the same `Content-Type`.

### Object keys

| Request | Object key |
| :--- | :--- |
| With `folder` | `{folder}/{timestamp}-{fileName}` |
| Without `folder` | `{timestamp}-{fileName}` |

The timestamp is in milliseconds. `folder` and `fileName` are used as received, without cleaning or encoding.

### Errors

Errors return `{ "message": "..." }`.

| Status | Message |
| :--- | :--- |
| `400` | `Request body missing.` |
| `400` | `fileName missing` |
| `400` | `contentType missing` |
| `500` | `Failed to generate signed URL` |

See [Error Handling](../guide/error-handling#from-the-backend) for causes.
