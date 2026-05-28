export default function App() {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        gap: "20px"
      }}
    >
      <h1>Version v1</h1>

      <button
        style={{
          backgroundColor: "blue",
          color: "white",
          padding: "15px 30px",
          border: "none",
          borderRadius: "10px",
          fontSize: "20px"
        }}
      >
        Click Me
      </button>
    </div>
  );
}