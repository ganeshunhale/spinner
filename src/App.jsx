
import { SpinnerWheel } from './componnent/spinner-wheel'

function App() {
  const names = ["Ali", "Brinda", "Charles", "David", "Emma", "Fatima", "Gabriel", "Hugo"]
  const winners = ["Ali", "Brinda", "Emma", "Gabriel"]
  return (
    <>
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        background: "linear-gradient(to bottom right, #f8fafc, #dbeafe, #fae8ff)",
      }}
    >
      <div style={{ maxWidth: "64rem", width: "100%" }}>
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <h1
            style={{
              fontSize: "3.75rem",
              fontWeight: "bold",
              background: "linear-gradient(to right, #2563eb, #9333ea, #ec4899)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginBottom: "1rem",
            }}
          >
            Spinner Wheel
          </h1>
          <p style={{ fontSize: "1.25rem", color: "#6B7280" }}>Spin the wheel and discover the lucky winner!</p>
        </div>

        <SpinnerWheel names={names} winners={winners} />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "1.5rem",
            paddingTop: "2rem",
          }}
        >
          <div
            style={{
              background: "rgba(255, 255, 255, 0.5)",
              backdropFilter: "blur(8px)",
              borderRadius: "1rem",
              padding: "1.5rem",
              border: "2px solid #e5e7eb",
              boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
            }}
          >
            <h3 style={{ fontWeight: "600", marginBottom: "0.75rem", fontSize: "1.125rem" }}>All Participants</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {names.map((name) => (
                <span
                  key={name}
                  style={{
                    padding: "0.5rem 1rem",
                    background: "#e5e7eb",
                    color: "#1f2937",
                    borderRadius: "9999px",
                    fontSize: "0.875rem",
                    fontWeight: "500",
                    boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
                  }}
                >
                  {name}
                </span>
              ))}
            </div>
          </div>

          <div
            style={{
              background: "rgba(255, 255, 255, 0.5)",
              backdropFilter: "blur(8px)",
              borderRadius: "1rem",
              padding: "1.5rem",
              border: "2px solid #e5e7eb",
              boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
            }}
          >
            <h3 style={{ fontWeight: "600", marginBottom: "0.75rem", fontSize: "1.125rem" }}>Eligible Winners</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {winners.map((name) => (
                <span
                  key={name}
                  style={{
                    padding: "0.5rem 1rem",
                    background: "#3B82F6",
                    color: "white",
                    borderRadius: "9999px",
                    fontSize: "0.875rem",
                    fontWeight: "500",
                    boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
                  }}
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
    </>
  )
}

export default App
