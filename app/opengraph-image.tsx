import { ImageResponse } from "next/og";

export const alt = "MR Sport Apparel — Custom Jersey Jogja, 10 Hari Jadi";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #101012 0%, #2a1a1e 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px", marginBottom: "40px" }}>
          <div style={{ fontSize: "120px", fontWeight: "900", fontStyle: "italic", color: "#fff", lineHeight: "1" }}>M</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: "36px", fontWeight: "700", color: "#fff", letterSpacing: "0.08em" }}>MR SPORT</div>
            <div style={{ fontSize: "14px", fontWeight: "500", color: "#aaa", letterSpacing: "0.2em" }}>APPAREL</div>
          </div>
        </div>

        <div style={{ display: "flex", fontSize: "72px", fontWeight: "700", color: "#fff", lineHeight: "1.1", textTransform: "uppercase", marginBottom: "20px" }}>
          Seragam tim yang <span style={{ fontStyle: "italic", color: "#d53a52" }}>bikin disegani.</span>
        </div>

        <div style={{ display: "flex", fontSize: "28px", color: "#aaa7a5", marginBottom: "50px" }}>Custom jersey Yogyakarta · Jadi dalam 10 hari</div>

        <div style={{ display: "flex", gap: "60px" }}>
          <div style={{ display: "flex", flexDirection: "column", borderLeft: "2px solid #c52a43", paddingLeft: "20px" }}>
            <div style={{ fontSize: "48px", fontWeight: "700", color: "#fff" }}>10</div>
            <div style={{ fontSize: "16px", color: "#888" }}>hari jadi</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", borderLeft: "2px solid #c52a43", paddingLeft: "20px" }}>
            <div style={{ fontSize: "48px", fontWeight: "700", color: "#fff" }}>100%</div>
            <div style={{ fontSize: "16px", color: "#888" }}>custom design</div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
