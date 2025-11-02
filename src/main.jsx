import {StrictMode, Suspense} from "react";
import {createRoot} from "react-dom/client";
import {HashRouter} from "react-router";
import {Provider} from "react-redux";
import store from "./store";
import App from "@/App.jsx";
// 样式重置 npm install normalize
import "normalize.css";
// 自定义重置样式
import "@/assets/css/reset.less";

createRoot(document.getElementById("root")).render(
    // 严格模式
    <StrictMode>
        {/*Route配置*/}
        <Suspense fallback={"Loading..."}>
            {/*Redux配置*/}
            <Provider store={store}>
                {/*Route配置*/}
                <HashRouter>
                    <App/>
                </HashRouter>
            </Provider>
        </Suspense>
    </StrictMode>
);
