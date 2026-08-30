import { ImageResponse } from "next/og";

export const alt = "CalcHub — Global Multi-Currency Finance Calculators";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "space-between",
          backgroundColor: "#0e1929",
          backgroundImage:
            "radial-gradient(circle at 25px 25px, rgba(255, 255, 255, 0.08) 2%, transparent 0%), radial-gradient(circle at 75px 75px, rgba(200, 155, 60, 0.15) 10%, transparent 0%)",
          backgroundSize: "100px 100px",
          padding: "70px 80px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Glow Orb Effect */}
        <div
          style={{
            position: "absolute",
            top: "-100px",
            right: "-100px",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(46, 81, 172, 0.45) 0%, transparent 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-80px",
            left: "30%",
            width: "450px",
            height: "450px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(200, 155, 60, 0.25) 0%, transparent 70%)",
          }}
        />

        {/* Top Header Badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "14px",
              backgroundColor: "#C89B3C",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#070e18",
              fontSize: "26px",
              fontWeight: "bold",
            }}
          >
            C
          </div>
          <span
            style={{
              fontSize: "36px",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "#ffffff",
            }}
          >
            Calc<span style={{ color: "#C89B3C" }}>Hub</span>
          </span>
          <span
            style={{
              marginLeft: "16px",
              padding: "6px 16px",
              borderRadius: "9999px",
              backgroundColor: "rgba(255, 255, 255, 0.1)",
              border: "1px solid rgba(255, 255, 255, 0.15)",
              color: "#94a3b8",
              fontSize: "16px",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            50+ Currencies
          </span>
        </div>

        {/* Main Pitch Title */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            maxWidth: "980px",
          }}
        >
          <h1
            style={{
              fontSize: "56px",
              fontWeight: 900,
              lineHeight: 1.12,
              color: "#ffffff",
              letterSpacing: "-0.03em",
              margin: 0,
            }}
          >
            Precision Multi-Currency
            <br />
            Financial Calculators
          </h1>
          <p
            style={{
              fontSize: "22px",
              lineHeight: 1.45,
              color: "#cbd5e1",
              margin: 0,
            }}
          >
            Loan Repayment • Compound Interest • Mortgage PITI • Savings Goals • Tax &amp; Budget
          </p>
        </div>

        {/* Bottom Feature Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            paddingTop: "24px",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
          }}
        >
          <div style={{ display: "flex", gap: "32px", fontSize: "16px", color: "#94a3b8", fontWeight: 600 }}>
            <span>⚡ Instant Calculations</span>
            <span>🔒 100% Client-Side Private</span>
            <span>📈 Interactive Charts</span>
          </div>
          <span style={{ fontSize: "16px", color: "#C89B3C", fontWeight: 700 }}>
            calc-hub-kohl.vercel.app
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
