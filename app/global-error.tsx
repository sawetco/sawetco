"use client";

import { useEffect } from "react";
import { geistSans } from "@/app/fonts";
import { ErrorState } from "@/components/error-state";
import { Button } from "@/components/ui/button";
import "./globals.css";

export default function GlobalError({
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
    <html lang="tr" className={`dark ${geistSans.variable}`}>
      <body>
        <ErrorState
          title="Site yüklenemedi"
          description="Yeniden deneyebilir veya ana sayfaya dönebilirsiniz."
          action={
            <Button
              type="button"
              variant="link"
              onClick={() => unstable_retry()}
            >
              Yeniden dene
            </Button>
          }
        />
      </body>
    </html>
  );
}
