export default function MobileShowcase() {

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#1a1a1e",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      {/* iPhone 15 Pro frame */}
      <div
        style={{
          position: "relative",
          width: 393,
          height: 852,
          borderRadius: 48,
          border: "6px solid #2a2a2e",
          boxShadow:
            "0 0 0 2px #1a1a1e, 0 0 0 4px #3a3a3e, 0 20px 60px rgba(0,0,0,0.5), 0 0 80px rgba(0,0,0,0.2), inset 0 0 2px rgba(255,255,255,0.05)",
          overflow: "hidden",
          background: "#000",
        }}
      >
        {/* App content via iframe */}
        <iframe
          src="/feed"
          style={{
            width: "100%",
            height: "100%",
            border: "none",
            borderRadius: 42,
          }}
          title="Longinus"
        />
      </div>

    </div>
  );
}
