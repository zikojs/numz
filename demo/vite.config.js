import { defineConfig } from 'vite';
import notebookViteResolver from "@zikojs/notebook-vite-resolver"
// import { viteSingleFile } from 'vite-plugin-singlefile'

export default defineConfig({
    plugins: [
        notebookViteResolver({
            modules: [
                "numz"
                // "ziko",
                // "ziko/dom",
                // "ziko/hooks",
                // "preact",
                // "preact/hooks",
                // "preact/jsx-runtime",
                // "react",
                // "react-dom/client",
                // "react/jsx-runtime",
                // "vue",
                // "vanjs-core"
            ]
        }),
        // viteSingleFile({
        //     removeViteModuleLoader: true,
        //     outputFileName: 'app.html'
        // })
    ],
    // build: {
    //     assetsInlineLimit: Infinity,
    //     cssCodeSplit: false,
    //     minify: true
    // }
});