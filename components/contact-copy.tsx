"use client";

import { Check, Copy, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

export function ContactCopy({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const timer = useRef(0);
  const pending = useRef(false);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copyAddress() {
    if (pending.current) return;
    pending.current = true;
    window.clearTimeout(timer.current);

    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("error");
    } finally {
      pending.current = false;
      timer.current = window.setTimeout(() => setStatus("idle"), 2200);
    }
  }

  return (
    <div className="mt-2 flex items-center">
      <Button
        aria-label={`${email} adresini kopyala`}
        className="copy-email h-10 gap-2 px-0 text-sm font-normal"
        data-status={status}
        onClick={copyAddress}
        type="button"
        variant="link"
      >
        <span aria-hidden="true" className="copy-icons">
          <Mail className="copy-icon-mail size-4" />
          <Copy className="copy-icon-clipboard size-4" />
          <Check className="copy-icon-check size-4" />
        </span>
        {email}
      </Button>
      <span
        className={
          status === "error" ? "ml-2 text-xs text-muted-foreground" : "sr-only"
        }
        role="status"
      >
        {status === "copied"
          ? "E-posta adresi kopyalandı."
          : status === "error"
            ? "E-posta adresi kopyalanamadı."
            : ""}
      </span>
    </div>
  );
}
