# Frontend API

The `snapbuckit` entry point exports two functions: `init` and `uploadFile`.

## `init()`

Sets the configuration for all later uploads. Call it before `uploadFile()`. Calling it again replaces the previous configuration.

```ts
function init(config: SDKConfig): void;
```

### `SDKConfig`

| Property | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `endpoint` | `string` | Yes | URL where the upload router is mounted. |
| `apiKey` | `string` | No | Sent unchanged as the `Authorization` header to your backend. The router [doesn't check it](../guide/security). |

```ts
import { init } from "snapbuckit";

init({
  endpoint: "https://api.example.com/api/upload",
  apiKey: userToken
});
```

## `uploadFile()`

Gets a pre-signed URL from your backend and uploads the file to S3.

```ts
function uploadFile(options: UploadFileOptions): Promise<string>;
```

### `UploadFileOptions`

| Property | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `file` | `File` | Yes | The file to upload. It needs a name and a [MIME type](../guide/frontend-setup#file-names-and-types). Wrap a `Blob` in a `File` first. |
| `folder` | `string` | No | Prefix for the object key, without a leading or trailing slash. |
| `onProgress` | `(progress: number) => void` | No | Called during the upload with a whole number from `0` to `100`. |

### Returns

A promise for the object's S3 URL, for example:

```
https://my-bucket.s3.us-east-1.amazonaws.com/invoices/1716911681000-march.pdf
```

The URL only opens if the bucket allows public reads.

### Errors

Rejects with an error whose `name` is `UploadError` and whose `message` is `File upload failed`. See [Error Handling](../guide/error-handling).

### Example

```ts
import { uploadFile } from "snapbuckit";

const url = await uploadFile({
  file,
  folder: "invoices",
  onProgress: (percent) => console.log(`${percent}%`)
});
```

## Types

`SDKConfig` and `UploadFileOptions` aren't exported by name. You can derive them:

```ts
import { init, uploadFile } from "snapbuckit";

type SDKConfig = Parameters<typeof init>[0];
type UploadFileOptions = Parameters<typeof uploadFile>[0];
```
