import tailwindAspectRatio from "@tailwindcss/aspect-ratio";
import defaultValues from "./app/develop/defaultValues";
import VueI18nPlugin from "@intlify/unplugin-vue-i18n";
import path from "path";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  ssr: true,
  app: {
    head: {
      title: "bdtronic",
      htmlAttrs: {
        lang: "en",
      },
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        {
          hid: "description",
          name: "description",
          content: "bdtronic",
        },
        { name: "format-detection", content: "telephone=no" },
      ],
      link: [{ rel: "icon", type: "image/png", href: "/favicon.png" }],
      script: [
        {
          type: "text/javascript",
          innerHTML: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
        })(window,document,'script','dataLayer','GTM-54TMMKX');`,
        },
        {
          src: "https://js.hsforms.net/forms/shell.js",
          type: "text/javascript",
          defer: true,
        },
      ],
    },
  },

  css: [
    "@/assets/fonts/all/fonts.css",
    "~/styles/global.css",
    "@fontsource/inter/400.css",
    "@fontsource/inter/600.css",
    "@fontsource/libre-baskerville/400.css",
    "@fontsource/libre-baskerville/400-italic.css",
    "@fontsource/libre-baskerville/700.css",
    "flag-icons/css/flag-icons.css",
  ],
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@import "~/styles/scss/main.scss";',
        },
      },
    },
    plugins: [
      VueI18nPlugin.vite({
        include: [path.resolve(__dirname, "./assets/locales/**")],
      }),
    ],
  },
  site: {
    url: defaultValues.baseURL,
    trailingSlash: true,
  },
  router: {
    trailingSlash: true,
    prefetchLinks: false,
  },
  modules: [
    "@nuxtjs/i18n",
    "@nuxtjs/prismic",
    "@nuxtjs/tailwindcss",
    "nuxt-swiper",
    "@nuxtjs/sitemap",
    [
      "@nuxtjs/algolia",
      {
        apiKey: "c01d50d5b2f221370c18e0d47ad2c16e",
        applicationId: "J2W0VHXNRA",
        instantSearch: {
          theme: "algolia",
        },
      },
    ],
  ],
  build: {
    lazySizes: {
      plugins: {
        blurUp: true,
        unveilhooks: true,
      },
    },
  },
  i18n: {
    /* module options */
    locales: [
      {
        code: "en-us",
        iso: "en-us",
        name: "English US",
      },
      {
        code: "en-en",
        iso: "en-en",
        name: "English",
      },
      {
        code: "de-de",
        iso: "de-de",
        name: "German",
      },
      {
        code: "it-it",
        iso: "it-it",
        name: "Italian",
      },
      {
        code: "en-it",
        iso: "en-it",
        name: "Italy EN",
      },
      {
        code: "es-mx",
        iso: "es-mx",
        name: "Mexico",
      },
      {
        code: "ko-kr",
        iso: "ko-kr",
        name: "Korean",
      },
      {
        code: "zh-cn",
        iso: "zh-cn",
        name: "Chinese",
      },
      {
        code: "en-gb",
        iso: "en-gb",
        name: "English GB",
      },
    ],
    vueI18n: "./i18n.config.ts",
    strategy: "prefix_and_default",
    defaultLocale: defaultValues.language,
    detectBrowserLanguage: false,
  },

  nitro: {
    prerender: {
      ignore: ["/api"],
    },
  },

  prismic: {
    endpoint: "https://bdtronic.cdn.prismic.io/api/v2",
    preview: "/api/preview",
  },

  tailwindcss: {
    config: {
      content: ["./app/**/*.{js,ts,vue}", "./slices/**/*.{js,ts,vue}"],
      theme: {
        fontFamily: {
          sans: 'UniversLTW01-55Roman, Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"',
          serif:
            '"Libre Baskerville", ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',
        },
      },
      plugins: [tailwindAspectRatio],
    },
  },
});
