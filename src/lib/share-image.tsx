import "server-only";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp, { type Sharp } from "sharp";
import { shareImageSize } from "@/lib/seo";

const inset = 64;
const coverWidth = shareImageSize.width - inset * 2;

function packageFont(path: string) {
  return readFile(join(process.cwd(), "node_modules/@fontsource", path));
}

/** Cards share the palette in globals.css, which stays the only color source. */
async function palette() {
  const css = await readFile(
    join(process.cwd(), "src/app/globals.css"),
    "utf8",
  );
  return (name: string) => {
    const value = css.match(new RegExp(`^\\s*--${name}: (#[\\da-f]+);`, "m"));
    if (!value) throw new Error(`Token --${name} tidak ditemukan`);
    return value[1];
  };
}

function encode(image: Sharp) {
  return image.jpeg({ quality: 86, mozjpeg: true }).toBuffer();
}

/** Fills the whole share image with a photo from public. */
export function renderSharePhoto(photo: string) {
  return encode(
    sharp(join(process.cwd(), "public", photo)).resize({
      ...shareImageSize,
      fit: "cover",
    }),
  );
}

export type ShareCard = {
  title: string;
  label: string;
  cover: string;
};

/** JPEG keeps photo covers light enough for chat app previews. */
export async function renderShareImage(card: ShareCard) {
  const [color, outfit, plex, cover] = await Promise.all([
    palette(),
    packageFont("outfit/files/outfit-latin-500-normal.woff"),
    packageFont("ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff"),
    // The renderer cannot measure WebP, so covers are decoded here.
    sharp(join(process.cwd(), "public", card.cover))
      .resize({ width: coverWidth })
      .jpeg({ quality: 90 })
      .toBuffer({ resolveWithObject: true }),
  ]);
  const png = new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        padding: `52px ${inset}px 0`,
        background: color("white"),
        color: color("ink"),
        fontFamily: "Outfit",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div
          style={{ display: "flex", fontSize: 32, letterSpacing: "-0.02em" }}
        >
          vourdev
          <span style={{ marginLeft: 10, color: color("ink-50") }}>
            digital studio
          </span>
        </div>
        <div
          style={{
            fontFamily: "Plex",
            fontSize: 22,
            color: color("ink-70"),
          }}
        >
          {card.label}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          margin: "36px 0 40px",
          fontSize: 64,
          lineHeight: 1.08,
          letterSpacing: "-0.02em",
        }}
      >
        <div style={{ textWrap: "balance" }}>{card.title}</div>
      </div>
      <div
        style={{
          display: "flex",
          flex: 1,
          overflow: "hidden",
          border: `1px solid ${color("ink-10")}`,
          borderBottomWidth: 0,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img
          src={`data:image/jpeg;base64,${cover.data.toString("base64")}`}
          width={cover.info.width}
          height={cover.info.height}
        />
      </div>
    </div>,
    {
      ...shareImageSize,
      fonts: [
        { name: "Outfit", data: outfit, weight: 500, style: "normal" },
        { name: "Plex", data: plex, weight: 500, style: "normal" },
      ],
    },
  );
  return encode(sharp(await png.arrayBuffer()));
}
