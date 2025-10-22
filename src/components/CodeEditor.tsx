import React from "react";
import { Sandpack } from "@codesandbox/sandpack-react";

export default function CodeEditor() {
  return (
    <Sandpack
      template="react"
      options={{ showTabs: true, showLineNumbers: true, wrapContent: true }}
    />
  );
}
