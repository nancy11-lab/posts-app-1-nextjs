
export const metadata = {
    title:'articles page'
}

export default function ({ children }) {
  return (
    <div>
      <h1>Articles</h1>
      <div
        style={{
          marginTop: "1rem",
          background: "blue",
          padding: "1rem",
          color: "#fff",
          borderRadius: "0.5rem",
        }}
      >
        {children}
      </div>
    </div>
  );
}
