# Introduction

Snapbuckit uploads files from the browser directly to Amazon S3. It is one npm package with two entry points:

- **`snapbuckit`** runs in the browser. It asks your backend for a pre-signed URL, uploads the file to S3 and reports progress.
- **`snapbuckit/server`** runs on your server. It is an Express router that creates the pre-signed URLs with your AWS credentials.

## How it works

Sending files through your own server costs memory and bandwidth. With a pre-signed URL, your server only grants permission and the file goes straight to S3.

<UploadFlow />

When the upload finishes, `uploadFile()` resolves with the file's S3 URL.

::: warning Add your own authentication
The router does not check who is calling it. Anyone who can reach the endpoint can get an upload URL, so protect it before you deploy. See [Authentication & Security](./security).
:::

## What you need

- An S3 bucket, and an IAM user that can write to it
- An Express server on Node.js 20 or later
- A browser app, with any framework or none

## Next steps

1. [Install the package](./installation)
2. [Set up the backend](./backend-setup)
3. [Allow browser uploads on your bucket](./s3-cors-policy)
4. [Upload a file from the frontend](./frontend-setup)
