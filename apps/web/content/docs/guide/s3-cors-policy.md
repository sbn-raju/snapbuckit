# S3 CORS Policy

The browser uploads directly to S3, which is a different origin from your app. S3 refuses those requests until you add a CORS policy to the bucket.

## Add the policy

1. Open your bucket in the [Amazon S3 console](https://console.aws.amazon.com/s3/).
2. Go to the **Permissions** tab.
3. Under **Cross-origin resource sharing (CORS)**, choose **Edit**.
4. Paste the policy below, replace the origins with your own, and save.

```json
[
  {
    "AllowedHeaders": ["Content-Type"],
    "AllowedMethods": ["PUT"],
    "AllowedOrigins": [
      "http://localhost:5173",
      "https://your-production-app.com"
    ],
    "MaxAgeSeconds": 3000
  }
]
```

## What each setting does

| Setting | Why it's there |
| :--- | :--- |
| `AllowedHeaders` | The upload sends a `Content-Type` header. |
| `AllowedMethods` | Uploads use `PUT`. Add `GET` if your app also reads files with `fetch`. |
| `AllowedOrigins` | The sites allowed to upload. Include the scheme and port, with no trailing slash. Avoid `*` in production. |
| `MaxAgeSeconds` | How long browsers may cache the CORS check. |

::: tip Your backend needs CORS too
This policy only covers the upload to S3. If your frontend and backend are on different origins, also [enable CORS in Express](./backend-setup#_3-mount-the-router).
:::
