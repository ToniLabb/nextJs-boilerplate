import { ImageResponse } from "next/og";
import { siteName } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px",
        background: "#09090b",
        color: "#f4f4f5",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "18px", fontSize: 28 }}>
        <div
          style={{
            width: 54,
            height: 54,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 14,
            background: "#a3e635",
            color: "#18181b",
            fontWeight: 700,
          }}
        >
          N
        </div>
        {siteName}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
        <div style={{ color: "#a3e635", fontSize: 24, letterSpacing: 2 }}>NEXT.JS FOUNDATION</div>
        <div style={{ maxWidth: 960, fontSize: 72, lineHeight: 1.05, letterSpacing: -3 }}>
          Build the product. Skip the setup loop.
        </div>
        <div style={{ color: "#a1a1aa", fontSize: 26 }}>
          Localized routing · SSR theming · Technical SEO · Strict TypeScript
        </div>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
