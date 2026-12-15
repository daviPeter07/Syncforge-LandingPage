import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import {
  SYNCFORGE_LOGO_BOTTOM_PIECE,
  SYNCFORGE_LOGO_TOP_PIECE,
  SYNCFORGE_LOGO_VIEWBOX,
} from "@/constants/brand";
import { SOCIAL_IMAGE_CONTENT } from "@/constants/seo";
import { getSiteUrl } from "@/lib/seo";

export const SOCIAL_IMAGE_SIZE = { width: 1200, height: 630 };

const FONT_DIR = join(process.cwd(), "src/assets/fonts");

async function loadFonts() {
  const [medium, semiBold, bold] = await Promise.all(
    ["Poppins-Medium.ttf", "Poppins-SemiBold.ttf", "Poppins-Bold.ttf"].map(
      (file) => readFile(join(FONT_DIR, file)),
    ),
  );

  return [
    { name: "Poppins", data: medium, weight: 500 as const, style: "normal" },
    { name: "Poppins", data: semiBold, weight: 600 as const, style: "normal" },
    { name: "Poppins", data: bold, weight: 700 as const, style: "normal" },
  ] as const;
}

function Logo({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size * (439 / 430)}
      viewBox={SYNCFORGE_LOGO_VIEWBOX}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="logo-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#77a7ff" />
          <stop offset="55%" stopColor="#2459f5" />
          <stop offset="100%" stopColor="#0a3499" />
        </linearGradient>
      </defs>
      <path d={SYNCFORGE_LOGO_TOP_PIECE} fill="url(#logo-fill)" />
      <path d={SYNCFORGE_LOGO_BOTTOM_PIECE} fill="url(#logo-fill)" />
    </svg>
  );
}

/** Globo (mesmo desenho do ícone "globe" do lucide), ao lado do domínio. */
function GlobeIcon({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#2459f5"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  );
}

/**
 * Imagem de compartilhamento (OpenGraph/Twitter), simples: logo com o nome,
 * a frase principal do Hero e o domínio, centralizados no fundo claro do site.
 */
export async function renderSocialImage() {
  const fonts = await loadFonts();
  const host = new URL(getSiteUrl()).host;
  const content = SOCIAL_IMAGE_CONTENT;

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        padding: "0 96px",
        backgroundColor: "#f6f8ff",
        color: "#0b1023",
        fontFamily: "Poppins",
        textAlign: "center",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <Logo size={64} />
        <div
          style={{
            display: "flex",
            fontSize: 40,
            fontWeight: 600,
            letterSpacing: -1,
          }}
        >
          SyncForge
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginTop: 56,
          fontSize: 68,
          fontWeight: 700,
          lineHeight: 1.08,
          letterSpacing: -2,
        }}
      >
        <div style={{ display: "flex" }}>{content.firstLine}</div>
        <div style={{ display: "flex", gap: 16 }}>
          <span>{content.secondLine}</span>
          <span style={{ color: "#2459f5" }}>{content.highlight}</span>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          marginTop: 56,
          fontSize: 26,
          fontWeight: 500,
          color: "#5b6785",
        }}
      >
        <GlobeIcon size={28} />
        {host}
      </div>
    </div>,
    { ...SOCIAL_IMAGE_SIZE, fonts: [...fonts] },
  );
}
