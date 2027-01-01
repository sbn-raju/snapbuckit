# FAQ & Roadmap

## Can I use it with Next.js?

The browser client works in client components. `snapbuckit/server` is an Express router, so it needs an Express server and can't be used directly as an App Router route handler.

## Does it support private files?

You can upload to a private bucket, but the returned URL won't open. Create pre-signed download URLs yourself with the AWS SDK.

## Is there a file size limit?

Snapbuckit doesn't set one. Each file is sent in a single `PUT`, which S3 limits to 5 GB.

## Can I cancel an upload or send several files at once?

There is no cancel option yet. For several files, call `uploadFile()` for each one:

```ts
const urls = await Promise.all(files.map((file) => uploadFile({ file })));
```

If one upload fails, `Promise.all` rejects while the others carry on. Use `Promise.allSettled` to get every result.

## Should I send `FormData`?

No. Pass the `File` object to `uploadFile()`.

## Can I change the URL expiry?

No. It is fixed at 60 seconds.

## Roadmap

These are planned but not available yet:

- Multiple file uploads with `uploadFiles()`
- Automatic retries
- Upload cancellation
- Ready-made React and Vue components
- Cloudflare R2 and Supabase Storage support
- Pre-signed downloads for private files

Have a request? [Open an issue on GitHub](https://github.com/sbn-raju/snapbuckit/issues).
