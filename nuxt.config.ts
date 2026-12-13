const isDev = process.env.NODE_ENV === "development";

export default defineNuxtConfig({
  ssr: true,
  future: {
    compatibilityVersion: 4,
  },
  modules: [
    "@nuxt/content",
    "@nuxt/ui",
    "@nuxt/image",
    "@pinia/nuxt",
    "@nuxtjs/i18n",
    "@nuxtjs/sitemap",
    "@nuxtjs/robots",
    "@tailwindcss/vite",
    "nuxt-security",
    "nuxt-schema-org",
    "@nuxt/a11y",
  ],
  content: {
    experimental: {
      sqliteConnector: "native",
    },
  },
  nitro: {
    preset: "vercel",
    prerender: {
      crawlLinks: true,
    },
  },
  css: ["~/assets/styles/main.css"],
  plugins: ["~/dayjs_client.ts"],
  i18n: {
    baseUrl: "https://codekorico.com",
    restructureDir: "i18n",
    langDir: "locales",
    locales: [
      { code: "en", name: "English", file: "en.json" },
      { code: "fr", name: "Français", file: "fr.json" },
    ],
    defaultLocale: "fr",
    strategy: "prefix_except_default",
    detectBrowserLanguage: false,
  },
  image: {
    provider: process.env.VERCEL ? "vercel" : "ipx",
    screens: {
      xs: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      xxl: 1536,
      avatar: 160,
      avatar2x: 320,
      hero: 1920,
    },
    domains: ["github.com", "avatars.githubusercontent.com"],
  },
  app: {
    head: {
      title: "CodeKorico",
      charset: "utf-8",
      viewport: "width=device-width, initial-scale=1.0",
    },
  },
  runtimeConfig: {
    resendApiKey: "",
  },
  routeRules: {
    "/": {
      appLayout: "index-header",
    },
    "/feed": {
      appLayout: "feed-header",
    },
    "/**": {
      appLayout: "default",
    },
    "/sitemap.xml": {
      prerender: true,
      security: {
        enabled: false, // Evite que COEP/CSP ne bloque les crawlers sur le XML
      },
    },
    "/sitemap_index.xml": {
      prerender: true,
      security: {
        enabled: false,
      },
    },
    "/__sitemap__.xml": {
      prerender: true,
      security: {
        enabled: false,
      },
    },
    "/api/__sitemap__/urls": {
      security: {
        enabled: false,
      },
    },
    "/projects": { redirect: { to: '/feed?kinds=project', statusCode: 301 }},
    "/articles": { redirect: { to: "/feed?kinds=article", statusCode: 301 }},
    "/experiments": { redirect: { to: "/feed?kinds=experiment", statusCode: 301 }},
    "/clients": { redirect: { to: "/feed?kinds=client", statusCode: 301 }},

    "/en/projects": { redirect: { to: '/en/feed?kinds=project', statusCode: 301 }},
    "/en/articles": { redirect: { to: "/en/feed?kinds=article", statusCode: 301 }},
    "/en/experiments": { redirect: { to: "/en/feed?kinds=experiment", statusCode: 301 }},
    "/en/clients": { redirect: { to: "/en/feed?kinds=client", statusCode: 301 }},
    /* "/about": { prerender: true },
    "/legal-notices": { prerender: true },
    "/terms": { prerender: true },
    "/accessibility": { prerender: true },
    "/en/about": { prerender: true },
    "/en/legal-notices": { prerender: true },
    "/en/terms": { prerender: true },
    "/en/accessibility": { prerender: true }, */
  },
  site: {
    url: "https://codekorico.com",
    name: "CodeKorico",
    // withSiteTrailingSlash: false
  },
  security: {
    headers: {
      crossOriginEmbedderPolicy: isDev ? "unsafe-none" : "require-corp",
      crossOriginOpenerPolicy: isDev ? "unsafe-none" : "same-origin",
      strictTransportSecurity: {
        maxAge: 31536000, // 1 an (Standard)
        includeSubdomains: true,
        preload: true,
      },
      contentSecurityPolicy: {
        "default-src": ["'self'"],
        "script-src": isDev
          ? [
              "'self'",
              "'unsafe-inline'",
              "'wasm-unsafe-eval'",
              "http://localhost:3000",
              "ws://localhost:3000",
              "blob:",
            ]
          : [
              "'self'",
              "'strict-dynamic'",
              "'nonce-{{nonce}}'",
              "'wasm-unsafe-eval'",
            ],
        "script-src-attr": isDev
          ? ["'unsafe-inline'"]
          : ["'self'", "'nonce-{{nonce}}'"],
        "style-src": ["'self'", "'unsafe-inline'"],
        "img-src": [
          "'self'",
          "data:",
          "https://github.com",
          "https://avatars.githubusercontent.com",
        ],
        "connect-src": isDev
          ? [
              "'self'",
              "http://localhost:3000",
              "ws://localhost:3000",
              "https://api.iconify.design",
              "https://api2.iconify.design",
            ]
          : [
              "'self'",
              "https://api.iconify.design",
              "https://api2.iconify.design",
            ],
        "upgrade-insecure-requests": !isDev,
      },
    },
  },
  robots: {
    disallow: [],
  },
  sitemap: {
    autoLastmod: true,
    sources: ["/api/__sitemap__/urls"],
    exclude: [],
  },
  ui: {
    theme: {
      colors: [
        "primary",
        "secondary",
        "theme-bg-1",
        "theme-bg-2",
        "theme-bg-3",
        "theme-text-1",
        "theme-text-2",
        "theme-text-3",
        "info",
        "success",
        "warning",
        "error",
      ],
    },
  },
  build: {
    transpile: [],
  },
  vite: {
    logLevel: "warn",
    optimizeDeps: {
      include: ["dayjs", "dayjs/locale/fr", "dayjs/locale/en", "zod"],
      exclude: ["better-sqlite3"],
    },
  },
  devtools: { enabled: true },
  compatibilityDate: "latest",
  features: {
    inlineStyles: true,
  },
  fonts: {
    defaults: {
      weights: [400, 600, 700],
      styles: ["normal"],
      subsets: ["latin", "latin-ext"],
    },
  },
});
