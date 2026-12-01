import type { Metadata } from "next";
import { ErrorState } from "@/components/error-state";

export const metadata: Metadata = {
  title: "Sayfa bulunamadı",
};

export default function NotFound() {
  return (
    <ErrorState
      title="Sayfa bulunamadı"
      description="Bağlantıyı kontrol edin veya ana sayfaya dönün."
    />
  );
}
