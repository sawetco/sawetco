import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { sharingImage, siteConfig } from "@/lib/site";

export const alt = sharingImage.alt;
export const size = { width: sharingImage.width, height: sharingImage.height };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const geistSerif = await readFile(
    join(process.cwd(), "app/fonts/geist-og.ttf"),
  );

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#000000",
        backgroundImage:
          "radial-gradient(ellipse at top right, #17367c 0%, #0c1c42 24%, #050c1c 47%, #000000 75%)",
        color: "#ededed",
        fontFamily: "Geist Serif",
        fontSize: 124,
        fontWeight: 400,
        letterSpacing: -3,
        lineHeight: 1,
      }}
    >
      {siteConfig.name}
    </div>,
    {
      ...size,
      fonts: [
        { name: "Geist Serif", data: geistSerif, weight: 400, style: "normal" },
      ],
    },
  );
}
