import React from "react";
import IDE from "./components/IDE";

export default function App() {
  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>
      <h1 style={{ textAlign: "center" }}>CipherStudio — Online React IDE</h1>
      <IDE />
    </div>
  );
}
