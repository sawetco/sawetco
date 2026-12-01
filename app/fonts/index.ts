import localFont from "next/font/local";

export const geistSans = localFont({
  src: "./geist-sans.woff2",
  weight: "100 900",
  variable: "--font-geist-sans",
  display: "swap",
});

export const geistMono = localFont({
  src: "./geist-mono.woff2",
  weight: "400",
  variable: "--font-geist-mono",
  display: "swap",
  preload: false,
});

export const geistSerif = localFont({
  src: "./geist-serif.woff2",
  weight: "400",
  variable: "--font-geist-serif",
  display: "swap",
  preload: false,
});
