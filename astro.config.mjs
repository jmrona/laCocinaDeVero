// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";
import vercel from "@astrojs/vercel";
import sitemap from "@astrojs/sitemap";
import minify from 'astro-minify-html-swc'

const closedRedirect = { status: 301, destination: '/' };
const locales = ["es", "en", "de"];

const redirectedPaths = [
  "/menu",
  "/about",
  "/llms.txt",
  ...locales.flatMap((locale) => [
    `/${locale}`,
    `/${locale}/menu`,
    `/${locale}/about`,
    `/api/${locale}/fetchMenuOfTheDay`,
  ]),
];

export default defineConfig({
  vite: {
    plugins: [tailwindcss(), minify()],
  },
  site: "https://lacocinadevero.es",
  output: "static",
  trailingSlash: "never",
  adapter: vercel(),
  integrations: [sitemap()],
  redirects: Object.fromEntries(
    redirectedPaths.map((path) => [path, closedRedirect]),
  ),
});
