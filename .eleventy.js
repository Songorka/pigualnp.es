import fs from "node:fs";
import path from "node:path";

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy("CNAME");
  eleventyConfig.addPassthroughCopy("src/robots.txt");
  eleventyConfig.addPassthroughCopy({ "src/.nojekyll": ".nojekyll" });
  // Tipografías autoalojadas: no se pide nada a Google en producción.
  eleventyConfig.addPassthroughCopy({
    "node_modules/@fontsource/anton/files/anton-latin-400-normal.woff2": "assets/fuentes/anton.woff2",
    "node_modules/@fontsource-variable/libre-franklin/files/libre-franklin-latin-wght-normal.woff2": "assets/fuentes/franklin.woff2",
    "node_modules/@fontsource-variable/libre-franklin/files/libre-franklin-latin-wght-italic.woff2": "assets/fuentes/franklin-cursiva.woff2",
  });

  const ahora = new Date();
  eleventyConfig.addGlobalData("anio", () => ahora.getFullYear());
  // Años desde el artículo de Cook (1971).
  eleventyConfig.addGlobalData("aniosSinResolver", () => ahora.getFullYear() - 1971);
  eleventyConfig.addGlobalData("hoyIso", () => ahora.toISOString().slice(0, 10));

  eleventyConfig.addFilter("fecha", (value) => {
    if (!value) return "";
    const d = value instanceof Date ? value : new Date(value);
    return d.toLocaleDateString("es-ES", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
  });
  eleventyConfig.addFilter("iso", (value) => {
    const d = value instanceof Date ? value : new Date(value);
    return d.toISOString().slice(0, 10);
  });
  eleventyConfig.addFilter("json", (value) => JSON.stringify(value));
  eleventyConfig.addFilter("sinEtiquetas", (html = "") => String(html).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim());

  // El signo "distinto de" no existe en la tipografía de titulares: se dibuja tachando un igual.
  eleventyConfig.addShortcode("neq", () =>
    `<span class="neq"><span aria-hidden="true">=</span><span class="oculto">≠</span></span>`
  );

  // Correo protegido: la dirección va codificada y la monta el navegador (sitio.js).
  eleventyConfig.addShortcode("correo", function (texto = "correo de contacto") {
    const site = JSON.parse(fs.readFileSync(path.join("src", "_data", "site.json"), "utf8"));
    return `<a class="correo" href="/aviso-legal/#titular" data-c="${site.correoCodificado}">${texto}</a>`;
  });

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    templateFormats: ["njk", "md", "html"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
