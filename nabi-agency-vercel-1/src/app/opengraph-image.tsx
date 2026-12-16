import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE } from "@/content/site";

const LOGO = `data:image/png;base64,${readFileSync(join(process.cwd(), "public/brand/nabi-logo-cream.png")).toString("base64")}`;

export const alt = "NABI AGENCY — Le marketing qui fait avancer votre business";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#161616",
          padding: "68px 72px",
          color: "#F2F1ED",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -180,
            top: -180,
            width: 680,
            height: 680,
            borderRadius: "50%",
            background: "radial-gradient(circle, #B87CE2 0%, #8C19B9 45%, rgba(22,22,22,0) 72%)",
            opacity: 0.9,
          }}
        />
        <img src={LOGO} width={132} height={99} alt="" />
        <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 880 }}>
          <div style={{ fontSize: 22, letterSpacing: 5, color: "#B87CE2", fontWeight: 600 }}>
            AGENCE DE DÉVELOPPEMENT MARKETING · MAROC
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 74, lineHeight: 1.02, fontWeight: 700, letterSpacing: -2.5 }}>
            Le marketing qui fait
            <br />
            avancer votre business.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 20,
            color: "rgba(242,241,237,0.5)",
            borderTop: "1px solid rgba(242,241,237,0.16)",
            paddingTop: 26,
          }}
        >
          <span>Stratégie · Contenu · Social media · Événementiel · Print</span>
          <span>{SITE.url.replace(/^https?:\/\//, "")}</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
