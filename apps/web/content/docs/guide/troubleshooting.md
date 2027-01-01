# Troubleshooting

The browser error is always `File upload failed`, so start in the **Network** tab of your developer tools. Check whether the `POST` to your backend or the `PUT` to S3 failed.

## The request to your backend fails

### `400` with `Request body missing.`

The JSON parser is missing or registered too late. Put it before the router:

```ts
app.use(express.json());
app.use("/api/upload", createUploadRouter({ /* ... */ }));
```

### `400` with `contentType missing` or `fileName missing`

The browser didn't detect a MIME type, or you passed a `Blob` instead of a `File`. See [File names and types](./frontend-setup#file-names-and-types).

### `404` or connection refused

Check that the server is running, and that `endpoint` in `init()` matches the full path where you mounted the router.

### `500` with `Failed to generate signed URL`

Read the error in your server log. A common cause is a missing environment variable, so make sure `dotenv` loads before you call `createUploadRouter()`.

### Blocked by CORS policy

If the blocked URL is your backend, add your frontend's origin to the [Express CORS settings](./backend-setup#_3-mount-the-router).

## The upload to S3 fails

### Blocked by CORS policy {#s3-blocked-by-cors}

If the blocked URL contains `amazonaws.com`, add a [CORS policy to the bucket](./s3-cors-policy). The origin must match exactly, including the scheme and port.

### S3 returns `403 Forbidden` {#s3-returns-403-forbidden}

Open the response body, which contains an S3 error code. Then check that:

- the access key and secret are correct, and aren't temporary credentials
- the IAM user has `s3:PutObject` on `arn:aws:s3:::your-bucket-name/*`
- the upload started within 60 seconds of the URL being created
- the server's clock is correct

### The bucket or region is wrong

`bucket` must be the bucket's name, not its ARN or URL. `region` must be the region the bucket was created in.

## The upload works but the URL doesn't open

- **`403` or `AccessDenied`:** the bucket is private, which is the S3 default. Allow public reads if the files are meant to be public.
- **`404`, or an unexpected address:** the file name may contain `#`, `?` or `%`. See [File names and types](./frontend-setup#file-names-and-types).
