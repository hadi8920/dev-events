"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";

export default function Error({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="status-page">
      <h1>Oops</h1>
      <p>Something went wrong while loading this page.</p>
      <button type="button" onClick={() => unstable_retry()}>
        Try again
      </button>
    </section>
  );
}
