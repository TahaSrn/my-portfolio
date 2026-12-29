import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "طاها احمدی | Taha Ahmadi";

export default async function OpenGraphImage() {
  const logoBuffer = await readFile(
    path.join(process.cwd(), "public", "logo-taha.png"),
  );
  const logo = `data:image/png;base64,${logoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "80px 96px",
          background:
            "radial-gradient(circle at 82% 22%, rgba(232,210,162,0.22), transparent 42%), radial-gradient(circle at 12% 88%, rgba(126,230,198,0.12), transparent 45%), linear-gradient(135deg, #0b1117 0%, #121a23 60%, #0d141b 100%)",
          color: "#eaf1f8",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 24,
            border: "1px solid rgba(232,210,162,0.45)",
            borderRadius: 28,
            display: "flex",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            maxWidth: 700,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 22px",
              borderRadius: 999,
              border: "1px solid rgba(232,210,162,0.5)",
              background: "rgba(232,210,162,0.12)",
              color: "#f9edcd",
              fontSize: 20,
              letterSpacing: 3,
              marginBottom: 34,
            }}
          >
            PORTFOLIO · 2026
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 82,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: -2,
              backgroundImage: "linear-gradient(135deg, #fcf3dd, #efdcb0, #c9a55f)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Taha Ahmadi
          </div>
          <div
            style={{
              display: "flex",
              width: 220,
              height: 3,
              borderRadius: 999,
              backgroundImage:
                "linear-gradient(90deg, #f9edcd, #c9a55f, transparent)",
              marginTop: 30,
              marginBottom: 28,
            }}
          />
          <div
            style={{
              display: "flex",
              fontSize: 32,
              color: "#9aa9ba",
              letterSpacing: 0.5,
            }}
          >
            Web Designer &amp; Developer
          </div>
        </div>
        <div
          style={{
            display: "flex",
            width: 340,
            height: 340,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 48,
            border: "1px solid rgba(232,210,162,0.4)",
            background: "rgba(232,210,162,0.06)",
          }}
        >
          <div
            style={{
              display: "flex",
              width: 260,
              height: 260,
              backgroundImage: `url(${logo})`,
              backgroundSize: "contain",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
            }}
          />
        </div>
      </div>
    ),
    { ...size },
  );
}
