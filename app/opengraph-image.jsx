import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/lib/content";

export const alt = "Nhat Tran - Marketing Operations Expert";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#121212";
const SOFT = "#3d3d3d";
const MUTE = "#666666";
const RED = "#c8102e";

export default async function Image() {
  const fontDir = join(process.cwd(), "assets/fonts");
  const [regular, medium] = await Promise.all([
    readFile(join(fontDir, "Jost-400.ttf")),
    readFile(join(fontDir, "Jost-500.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          backgroundColor: "#ffffff",
          borderTop: `10px solid ${INK}`,
          fontFamily: "Jost",
          color: INK,
        }}
      >
        <div
          style={{
            display: "flex",
            marginTop: "74px",
            fontSize: "19px",
            fontWeight: 500,
            letterSpacing: "0.2em",
            color: RED,
          }}
        >
          PORTFOLIO
        </div>
        <div
          style={{
            display: "flex",
            marginTop: "20px",
            fontSize: "136px",
            lineHeight: 1,
            letterSpacing: "-0.035em",
          }}
        >
          {profile.name}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: "26px",
            fontSize: "33px",
            color: SOFT,
          }}
        >
          {profile.role}
        </div>
        <div
          style={{
            display: "flex",
            width: "1040px",
            height: "5px",
            marginTop: "50px",
            borderTop: `1px solid ${INK}`,
            borderBottom: `1px solid ${INK}`,
          }}
        />
        <div
          style={{
            display: "flex",
            width: "880px",
            marginTop: "40px",
            justifyContent: "center",
            textAlign: "center",
            fontSize: "27px",
            lineHeight: 1.45,
          }}
        >
          {profile.tagline}
        </div>
        <div
          style={{
            display: "flex",
            position: "absolute",
            bottom: "40px",
            fontSize: "19px",
            letterSpacing: "0.08em",
            color: MUTE,
          }}
        >
          nhattran.me
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Jost", data: regular, style: "normal", weight: 400 },
        { name: "Jost", data: medium, style: "normal", weight: 500 },
      ],
    }
  );
}
