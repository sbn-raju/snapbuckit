"use client";

import { useEffect, useRef } from "react";

// The article streams in after Next.js has already tried to scroll to the
// heading in the URL, so the scroll is repeated once the article is there.
export function ScrollToHash() {
  const done = useRef(false);

  useEffect(() => {
    if (done.current) return;
    done.current = true;
    if (!location.hash) return;
    // No `behavior` here: an instant jump overshoots when the browser is already
    // smooth-scrolling to the same heading.
    document
      .getElementById(decodeURIComponent(location.hash.slice(1)))
      ?.scrollIntoView();
  }, []);

  return null;
}
