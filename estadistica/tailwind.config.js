import comunesConfig from '../_comunes/tailwind.config.js';

export default {
  presets: [comunesConfig],
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
    "../_comunes/**/*.{vue,js,ts,jsx,tsx}"
  ]
}