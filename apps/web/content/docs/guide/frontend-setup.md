# Frontend Setup

## 1. Initialize the SDK

Call `init()` once when your app starts, for example in `main.tsx`.

```ts
import { init } from "snapbuckit";

init({
  endpoint: "http://localhost:3000/api/upload" // where you mounted the router
});
```

If your backend checks an `Authorization` header, pass its value as `apiKey`. See [Authentication & Security](./security).

## 2. Upload a file

```ts
import { uploadFile } from "snapbuckit";

const input = document.querySelector<HTMLInputElement>("#file")!;

input.addEventListener("change", async () => {
  const file = input.files?.[0];
  if (!file) return;

  try {
    const url = await uploadFile({ file, folder: "users/avatars" });
    console.log("Uploaded:", url);
  } catch (error) {
    console.error(error);
  }
});
```

`folder` is optional. The router adds a timestamp to each name, so two files called `profile.jpg` don't normally overwrite each other:

```
users/avatars/1716911681000-profile.jpg
```

::: info The URL may not be public
`uploadFile()` returns the object's S3 address. It only opens in a browser if your bucket allows public reads.
:::

## 3. Show progress

`onProgress` receives a whole number from `0` to `100`.

```html
<progress id="bar" max="100" value="0"></progress>
```

```ts
const bar = document.querySelector<HTMLProgressElement>("#bar")!;

await uploadFile({
  file,
  onProgress: (percent) => {
    bar.value = percent;
  }
});
```

`100` means the browser has sent every byte. Wait for the promise to resolve before showing the upload as complete, because S3 can still reject it.

## File names and types

The router needs a file name and a MIME type, and uses the name in the URL without encoding it. Two cases need handling:

- **No MIME type.** Browsers leave `file.type` empty for extensions they don't recognize, and the upload fails.
- **Special characters.** Names containing `#`, `?` or `%` upload, but the returned URL won't point to the file.

This helper covers both:

```ts
function prepareFile(file: File): File {
  const name = file.name.replace(/[^\w.-]+/g, "-");
  const type = file.type || "application/octet-stream";
  return new File([file], name, { type });
}

await uploadFile({ file: prepareFile(file) });
```

## Next steps

- [Handle upload errors](./error-handling)
- [See a complete React component](./react-example)
