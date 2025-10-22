import React, { useState } from "react";
import { Sandpack } from "@codesandbox/sandpack-react";

export default function IDE() {
  const [files, setFiles] = useState({
    "/App.js": `export default function App() { return <h1>Hello CipherStudio!</h1> }`,
    "/index.js": `import React from "react"; import ReactDOM from "react-dom/client"; import App from "./App"; const root = ReactDOM.createRoot(document.getElementById("root")); root.render(<App />);`
  });

  return (
    <Sandpack
      template="react"
      files={files}
      options={{
        showLineNumbers: true,
        showTabs: true,
        wrapContent: true,
      }}
    />
  );
}
