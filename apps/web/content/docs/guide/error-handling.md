# Error Handling

## In the browser

If anything goes wrong, `uploadFile()` rejects with an `UploadError`. The message is always `File upload failed`, whatever the cause.

```ts
try {
  const url = await uploadFile({ file });
} catch (error) {
  if (error instanceof Error && error.name === "UploadError") {
    showMessage("Upload failed. Please try again.");
  } else {
    throw error;
  }
}
```

Check `error.name`, because the `UploadError` class isn't exported and `instanceof UploadError` isn't possible.

### Finding the cause

The error doesn't include the original failure. Open the **Network** tab in your browser's developer tools and see which request failed:

| What you see | Where to look |
| :--- | :--- |
| No request at all | `init()` wasn't called before `uploadFile()` |
| `POST` to your backend failed | The response body, listed [below](#from-the-backend) |
| `PUT` to `amazonaws.com` failed | [S3 CORS](./s3-cors-policy) or [AWS permissions](./troubleshooting#s3-returns-403-forbidden) |

### Retrying

Uploads aren't retried automatically. Calling `uploadFile()` again is safe: it requests a new URL and creates a new object key.

## From the backend

The router responds with JSON in the form `{ "message": "..." }`.

| Status | Message | Cause |
| :--- | :--- | :--- |
| `400` | `Request body missing.` | `express.json()` is missing or registered after the router |
| `400` | `fileName missing` | The file has no name, for example a plain `Blob` |
| `400` | `contentType missing` | The browser couldn't detect a MIME type |
| `500` | `Failed to generate signed URL` | Signing failed. The full error is in your server log. |

For the two file problems, see [File names and types](./frontend-setup#file-names-and-types).
