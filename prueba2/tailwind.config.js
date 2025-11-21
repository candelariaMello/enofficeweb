import comunesConfig from '../comunes/tailwind.config.js';

export default {
  presets: [comunesConfig],
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
    "../comunes/**/*.{vue,js,ts,jsx,tsx}"
  ]
}