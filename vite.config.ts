import { defineConfig, loadEnv, type Plugin } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import path from "node:path"
import { site } from "./src/data/site"

/** Puts the real site address into the %SITE_URL% placeholders of index.html. */
function siteUrl(): Plugin {
  return { name: "site-url", transformIndexHtml: (html) => html.split("%SITE_URL%").join(site.url) }
}

/**
 * Runs the files in /api while developing locally. On Vercel those files become server
 * functions by themselves; this just makes `pnpm dev` behave the same way.
 * Settings such as RESEND_API_KEY are read from a .env.local file (see .env.example).
 */
function localApi(): Plugin {
  return {
    name: "local-api",
    configureServer(server) {
      Object.assign(process.env, loadEnv(server.config.mode, server.config.root, ""))
      server.middlewares.use("/api", async (req, res, next) => {
        const name = (req.url ?? "").split("?")[0].replace(/^\/|\/$/g, "")
        if (!/^[a-z-]+$/.test(name)) return next()
        try {
          const mod = await server.ssrLoadModule(`/api/${name}.ts`)
          await mod.default(req, res)
        } catch (error) {
          console.error(error)
          res.statusCode = 500
          res.end("Server function failed")
        }
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localApi(), siteUrl()],
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
})
