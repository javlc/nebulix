/** @type {import("prettier").Config} */
export default {
  printWidth: 100,
  singleQuote: false,
  singleAttributePerLine: false,
  useTabs: false,
  plugins: ["prettier-plugin-astro", "prettier-plugin-tailwindcss"],
  overrides: [
    {
      files: "*.astro",
      options: {
        parser: "astro",
      },
    },
  ],
};
