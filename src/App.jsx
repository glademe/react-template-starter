import React, {memo} from "react";
import {useRoutes} from "react-router";
import routes from "@/router";
import AppHeader from "@/components/app-header/index.jsx";
import AppFooter from "@/components/app-footer/index.jsx";

const App = memo(() => {
    return (
        <div className="app">
            <AppHeader/>
            <div className="pages">{useRoutes(routes)}</div>
            <AppFooter/>
        </div>
    );
});

export default App;
