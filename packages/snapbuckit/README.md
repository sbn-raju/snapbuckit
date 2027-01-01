# 📦 snapbuckit

### Elegant S3 uploads directly from the browser with built-in progress tracking.

[![npm version](https://img.shields.io/npm/v/snapbuckit.svg?style=flat-flat&color=3178c6)](https://www.npmjs.com/package/snapbuckit)
[![License](https://img.shields.io/github/license/sbn-raju/snapbuckit?style=flat-flat&color=44cc11)](https://github.com/sbn-raju/snapbuckit/blob/main/LICENSE)
[![NPM Downloads](https://img.shields.io/npm/dm/snapbuckit.svg?style=flat-flat&color=ff69b4)](https://www.npmjs.com/package/snapbuckit)

`snapbuckit` uploads files from the browser straight to Amazon S3. One package covers both sides: an Express router that signs upload URLs with your AWS credentials, and a browser client that requests a URL, uploads the file and reports progress.

---

## 🚀 Features

*   **Zero S3 Credentials Exposed:** AWS keys never touch your client-side code.
*   **Direct S3 Streaming:** Files upload directly from the user's browser to S3, bypassing server bottleneck.
*   **Ultra-lightweight:** No bulky `@aws-sdk` bundles inside your web app.
*   **Real-time Progress:** Built-in exact progress indicators (0% to 100%) for interactive user interfaces.
*   **Programmatic S3 Prefixing:** Optional folder configuration for cataloging assets.
*   **Fully Type-Safe:** Ships with robust TypeScript definitions.

---

## 📦 Installation

Install the package via npm, yarn, or pnpm:

```bash
npm install snapbuckit
# or
yarn add snapbuckit
# or
pnpm add snapbuckit
```

| Where | Import from | Exports |
| --- | --- | --- |
| Browser | `snapbuckit` | `init`, `uploadFile` |
| Server | `snapbuckit/server` | `createUploadRouter` |

If your frontend and backend are separate projects, install the package in both. Only `snapbuckit/server` loads the AWS SDK and Express, so they stay out of your browser bundle.

---

## ⚡ Quick Start

### 1. Mount the Router on Your Server
This example also uses `express`, `cors` and `dotenv`, so install them in your backend if you don't have them yet. Set `AWS_BUCKET`, `AWS_REGION`, `AWS_ACCESS_KEY_ID` and `AWS_SECRET_ACCESS_KEY` in its `.env` file.

```typescript
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createUploadRouter } from "snapbuckit/server";

dotenv.config();

const app = express();

// Enable CORS for frontend applications
app.use(cors({
  origin: "http://localhost:5173", // URL of your frontend server
  credentials: true
}));

// CRITICAL: Mount JSON parser middleware BEFORE the router
app.use(express.json());

// Register the Upload endpoint
app.use(
  "/api/upload",
  createUploadRouter({
    bucket: process.env.AWS_BUCKET!,
    region: process.env.AWS_REGION!,
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!
  })
);

app.listen(3000, () => {
  console.log("S3 Token server listening on port 3000");
});
```

The router doesn't check who is calling it, so add your own authentication in front of it before you deploy.

### 2. Initialize the Browser Client
Initialize the SDK once at the root level of your application (e.g., `main.tsx` or `index.ts`):

```typescript
import { init } from "snapbuckit";

init({
  endpoint: "http://localhost:3000/api/upload" // Your backend express route mounting snapbuckit/server
});
```

### 3. Upload a File
Invoke `uploadFile` inside your file selection event handler:

```typescript
import { uploadFile } from "snapbuckit";

async function handleFileUpload(file: File) {
  try {
    const fileUrl = await uploadFile({
      file,
      folder: "user-assets",
      onProgress: (progress) => {
        console.log(`Upload Progress: ${progress}%`);
      }
    });

    console.log("Uploaded successfully! Public URL:", fileUrl);
  } catch (error) {
    console.error("Upload failed:", error);
  }
}
```

---

## 💻 Full React Example with Progress Bar

Here is how to build a production-grade React file uploader using `snapbuckit`:

```tsx
import React, { useState } from "react";
import { init, uploadFile } from "snapbuckit";

// Initialize Snapbuckit at app startup
init({
  endpoint: "http://localhost:3000/api/upload"
});

export const Uploader: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState<number>(0);
  const [uploading, setUploading] = useState<boolean>(false);
  const [uploadedUrl, setUploadedUrl] = useState<string>("");
  const [error, setError] = useState<string>("");

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setError("");
    }
  };

  const executeUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setUploading(true);
    setProgress(0);
    setError("");

    try {
      const url = await uploadFile({
        file,
        folder: "profile-images",
        onProgress: (percent) => {
          setProgress(percent);
        }
      });
      setUploadedUrl(url);
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h3>Profile Asset Uploader</h3>
      <form onSubmit={executeUpload}>
        <input type="file" onChange={onFileChange} disabled={uploading} />
        <button type="submit" disabled={!file || uploading}>
          {uploading ? "Uploading..." : "Upload to S3"}
        </button>
      </form>

      {uploading && (
        <div style={styles.track}>
          <div style={{ ...styles.bar, width: `${progress}%` }} />
          <span style={styles.progressText}>{progress}%</span>
        </div>
      )}

      {error && <p style={styles.error}>{error}</p>}
      {uploadedUrl && (
        <div style={styles.success}>
          <p>File successfully uploaded!</p>
          <a href={uploadedUrl} target="_blank" rel="noreferrer">Open Asset</a>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    maxWidth: "400px",
    fontFamily: "sans-serif"
  },
  track: {
    height: "20px",
    width: "100%",
    backgroundColor: "#eee",
    borderRadius: "10px",
    marginTop: "15px",
    position: "relative" as const,
    overflow: "hidden" as const
  },
  bar: {
    height: "100%",
    backgroundColor: "#4caf50",
    transition: "width 0.1s ease-out"
  },
  progressText: {
    position: "absolute" as const,
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    fontSize: "12px",
    fontWeight: "bold" as const,
    color: "#000"
  },
  error: { color: "red", marginTop: "10px" },
  success: { color: "green", marginTop: "10px" }
};
```

---

## 📖 API Reference

### `init()`
Configures the global SDK parameters. Must be invoked before performing any upload operations.

```typescript
function init(config: SDKConfig): void;
```

**Parameters:**
*   `endpoint` (`string`): The server URL where you mounted the `createUploadRouter()` router.
*   `apiKey` (`string`, *optional*): An optional string passed under the `Authorization` header to secure your backend route.

---

### `uploadFile()`
Orchestrates S3 signed-url negotiation and streams the file binary directly using standard `PUT` requests with full progress reporting.

```typescript
function uploadFile(options: UploadFileOptions): Promise<string>;
```

**Parameters:**
*   `file` (`File`): The browser-native file object.
*   `folder` (`string`, *optional*): S3 directory prefix (e.g. `avatars`, `invoices/2026`).
*   `onProgress` (`(progress: number) => void`, *optional*): Triggers progress updates as rounded integers (`0-100`).

**Returns:**
*   `Promise<string>`: The publicly accessible S3 asset URL.

---

### `createUploadRouter()`
Generates an Express Router targeting your bucket parameters.

```typescript
function createUploadRouter(config: ConnectifyConfig): express.Router;
```

**Configuration Options:**
*   `bucket` (`string`): Target Amazon S3 bucket name.
*   `region` (`string`): Bucket region (e.g. `us-east-2`).
*   `accessKeyId` (`string`): IAM User credentials containing S3 write clearance.
*   `secretAccessKey` (`string`): IAM User Secret Key.

**Route Details:**
*   **Method:** `POST`
*   **Path:** `/` (mount endpoint, e.g., `/api/upload`)
*   **Payload Requirements (JSON):**
    ```json
    {
      "fileName": "avatar.jpg",
      "contentType": "image/jpeg",
      "folder": "users/profiles"
    }
    ```
*   **Return Format:**
    ```json
    {
      "uploadUrl": "https://[bucket].s3.[region].amazonaws.com/[folder]/[timestamp]-avatar.jpg?AWSAccessKeyId=...",
      "fileUrl": "https://[bucket].s3.[region].amazonaws.com/[folder]/[timestamp]-avatar.jpg"
    }
    ```

---

## 🛡️ S3 Bucket CORS Settings

Direct browser PUT streams are blocked by S3 default policies. Add this CORS config to your S3 bucket permissions dashboard:

```json
[
  {
    "AllowedHeaders": ["*"],
    "AllowedMethods": ["PUT", "POST", "GET"],
    "AllowedOrigins": ["http://localhost:5173"],
    "ExposeHeaders": ["ETag"],
    "MaxAgeSeconds": 3000
  }
]
```

---

## 🚨 Troubleshooting

### S3 CORS Blocks Uploads
If your upload console logs `CORS policy: No 'Access-Control-Allow-Origin' header is present...`, S3 is rejecting PUT streams from your localhost origin. 
**Solution:** Enable `PUT` methods for your client origin in your AWS S3 bucket's CORS policy permissions tab.

### `Upload failed` error throws immediately
Ensure your backend has `express.json()` middleware configured **before** registering the upload router, otherwise, it cannot parse the JSON request to allocate a signed URL.

---

## 📄 License
[![License](https://img.shields.io/github/license/sbn-raju/snapbuckit?style=flat-flat&color=44cc11)](https://github.com/sbn-raju/snapbuckit/blob/main/LICENSE)
