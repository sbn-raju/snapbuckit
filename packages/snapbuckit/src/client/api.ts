import { getConfig } from "./config";
import { SignedUrlResponse } from "./types";

export const getSignedUrl = async (
  file: File,
  folder?: string
): Promise<SignedUrlResponse> => {
  const config = getConfig();

  const response = await fetch(config.endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: config.apiKey || ""
    },
    body: JSON.stringify({
      fileName: file.name,
      contentType: file.type,
      folder
    })
  });

  // Unlike axios, fetch does not reject on HTTP error statuses.
  if (!response.ok) {
    throw new Error(
      `Signed URL request failed with status ${response.status}`
    );
  }

  return response.json();
};
