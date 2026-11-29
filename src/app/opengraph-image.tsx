import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/content";
import { ogContent } from "@/lib/seo";

export const alt = "Maanav Shah, Full-stack engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The Day tokens from globals.css. CSS variables do not exist inside next/og.
// Orange is a fill only (the bar): never text on this light background.
const colors = {
  bg: "#F5F3EE",
  ink: "#111317",
  muted: "#5A5F69",
  accent: "#FF5A1F",
};

// next/og reads ttf, otf and woff (not woff2, which next/font uses), so the fonts come from
// the @fontsource packages. This route has no dynamic input, so Next renders it at build time.
async function loadFont(pkg: string, file: string): Promise<Buffer | null> {
  try {
    return await readFile(
      join(process.cwd(), "node_modules", "@fontsource", pkg, "files", file),
    );
  } catch {
    return null; // fall back to the default font rather than failing the build
  }
}

export default async function Image() {
  const content = ogContent(site);
  const weights = [500, 700] as const;
  const files = await Promise.all(
    weights.map((weight) =>
      loadFont("space-grotesk", `space-grotesk-latin-${weight}-normal.woff`),
    ),
  );
  const fonts = weights.flatMap((weight, index) => {
    const data = files[index];
    return data
      ? [{ name: "Space Grotesk", data, style: "normal" as const, weight }]
      : [];
  });

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: colors.bg,
        color: colors.ink,
        fontFamily: "Space Grotesk",
        fontWeight: 500,
        padding: 72,
      }}
    >
      <div style={{ display: "flex", fontSize: 36, color: colors.muted }}>
        {content.name}
      </div>
      <div
        style={{
          display: "flex",
          fontWeight: 700,
          fontSize: 80,
          lineHeight: 1.1,
          letterSpacing: -2,
        }}
      >
        {content.headline}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ width: 160, height: 12, background: colors.accent }} />
        <div style={{ display: "flex", fontSize: 34, color: colors.muted }}>
          {content.role}
        </div>
      </div>
    </div>,
    { ...size, fonts },
  );
}
