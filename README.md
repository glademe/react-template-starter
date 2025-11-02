# 快速搭建React脚手架Starter,目前基于React、Redux、Vite、Axios、Less
# 1.重置Css样式
```bash
npm install normalize.css
```
# 2.安装Less
```bash
npm install less
```
## 2.1 vite集成Less vite.config.js
```js
   css: {
    preprocessorOptions: {
        less: {
            javascriptEnabled: true
        }
    }
}
```

# 3.安装React-Router
```bash
npm install react-router
```
## 3.1 Vite解析js文件配置 vite.config.js
```bash
   // 处理Vite 解析js文件
esbuild: {
    loader: 'jsx',
        include: /src\/.*\.jsx?$/,
        exclude: [],
},
optimizeDeps: {
    esbuildOptions: {
        loader: {
            '.js': 'jsx',
        },
    },
}
```

# 4.安装Redux
```bash
   npm install @reduxjs/toolkit
```

# 5.安装axios
```bash
  npm install axios
```