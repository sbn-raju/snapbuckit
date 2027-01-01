# React Example

A file picker with progress, error and success states.

Initialize the SDK once, in your entry file:

```tsx
// main.tsx
import { init } from "snapbuckit";

init({ endpoint: "http://localhost:3000/api/upload" });
```

Then add the component:

```tsx
// Uploader.tsx
import { useState, type ChangeEvent } from "react";
import { uploadFile } from "snapbuckit";

type Status = "idle" | "uploading" | "done" | "error";

export function Uploader() {
  const [status, setStatus] = useState<Status>("idle");
  const [progress, setProgress] = useState(0);
  const [url, setUrl] = useState("");

  async function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setStatus("uploading");
    setProgress(0);

    try {
      setUrl(await uploadFile({
        file,
        folder: "avatars",
        onProgress: setProgress
      }));
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div>
      <label>
        Profile picture{" "}
        <input
          type="file"
          accept="image/*"
          onChange={handleChange}
          disabled={status === "uploading"}
        />
      </label>

      {status === "uploading" && (
        <progress max={100} value={progress} aria-label="Upload progress" />
      )}
      {status === "error" && <p role="alert">Upload failed. Please try again.</p>}
      {status === "done" && <a href={url}>View file</a>}
    </div>
  );
}
```

The **View file** link only opens if your bucket allows public reads.

::: tip Next.js
Uploads run in the browser, so add `"use client"` to the component and call `init()` from client code too.
:::
