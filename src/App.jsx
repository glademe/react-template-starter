import React, { memo } from "react";
import { useRoutes } from "react-router";
import routes from "@/router";

const App = memo(() => {
  return (
    <div className="app">
      <div className="header">Headerqqqqq</div>
      <div className="pages">{useRoutes(routes)}</div>
      <div className="footer">Footer</div>
    </div>
  );
});

export default App;
