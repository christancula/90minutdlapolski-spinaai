/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      "colors": {
              "surface-tint": "#ffb3b3",
              "surface-dim": "#1f0f0f",
              "primary": "#ffb3b3",
              "on-tertiary-fixed": "#002020",
              "secondary": "#c6c6c7",
              "on-tertiary": "#003737",
              "on-primary": "#680015",
              "surface": "#1f0f0f",
              "primary-fixed": "#ffdad9",
              "surface-variant": "#443030",
              "secondary-fixed-dim": "#c6c6c7",
              "on-secondary-container": "#b4b5b5",
              "tertiary-fixed-dim": "#78d6d5",
              "on-secondary": "#2f3131",
              "on-error-container": "#ffdad6",
              "primary-container": "#dc143c",
              "on-tertiary-fixed-variant": "#004f4f",
              "secondary-fixed": "#e2e2e2",
              "outline": "#ac8888",
              "background": "#1f0f0f",
              "error": "#ffb4ab",
              "on-secondary-fixed-variant": "#454747",
              "inverse-on-surface": "#3f2b2b",
              "primary-fixed-dim": "#ffb3b3",
              "on-tertiary-container": "#c9fffe",
              "on-primary-container": "#fff1f0",
              "tertiary-fixed": "#95f2f1",
              "surface-container-high": "#382525",
              "on-primary-fixed-variant": "#920022",
              "tertiary": "#78d6d5",
              "surface-bright": "#493434",
              "secondary-container": "#454747",
              "inverse-surface": "#fcdbda",
              "outline-variant": "#5c3f3f",
              "error-container": "#93000a",
              "surface-container": "#2d1b1b",
              "surface-container-lowest": "#190a0a",
              "on-surface": "#fcdbda",
              "on-secondary-fixed": "#1a1c1c",
              "surface-container-highest": "#443030",
              "on-surface-variant": "#e6bdbc",
              "on-error": "#690005",
              "inverse-primary": "#bf0030",
              "surface-container-low": "#281717",
              "on-primary-fixed": "#40000a",
              "tertiary-container": "#007d7d",
              "on-background": "#fcdbda"
      },
      "borderRadius": {
              "DEFAULT": "0.25rem",
              "lg": "0.5rem",
              "xl": "0.75rem",
              "full": "9999px"
      },
      "spacing": {
              "xs": "4px",
              "margin-mobile": "20px",
              "xl": "48px",
              "md": "16px",
              "sm": "8px",
              "unit": "4px",
              "lg": "24px",
              "gutter": "24px",
              "margin-desktop": "64px"
      },
      "fontFamily": {
              "label-lg": [
                      "Hanken Grotesk"
              ],
              "label-sm": [
                      "Hanken Grotesk"
              ],
              "headline-lg-mobile": [
                      "Anton"
              ],
              "body-md": [
                      "Hanken Grotesk"
              ],
              "body-lg": [
                      "Hanken Grotesk"
              ],
              "headline-lg": [
                      "Anton"
              ],
              "headline-md": [
                      "Anton"
              ],
              "display-lg": [
                      "Anton"
              ]
      },
      "fontSize": {
              "label-lg": [
                      "14px",
                      {
                              "lineHeight": "1.2",
                              "letterSpacing": "0.1em",
                              "fontWeight": "700"
                      }
              ],
              "label-sm": [
                      "12px",
                      {
                              "lineHeight": "1.2",
                              "letterSpacing": "0.05em",
                              "fontWeight": "700"
                      }
              ],
              "headline-lg-mobile": [
                      "36px",
                      {
                              "lineHeight": "1.1",
                              "letterSpacing": "0.02em",
                              "fontWeight": "400"
                      }
              ],
              "body-md": [
                      "16px",
                      {
                              "lineHeight": "1.5",
                              "fontWeight": "400"
                      }
              ],
              "body-lg": [
                      "18px",
                      {
                              "lineHeight": "1.5",
                              "fontWeight": "500"
                      }
              ],
              "headline-lg": [
                      "48px",
                      {
                              "lineHeight": "1.1",
                              "letterSpacing": "0.02em",
                              "fontWeight": "400"
                      }
              ],
              "headline-md": [
                      "32px",
                      {
                              "lineHeight": "1.2",
                              "letterSpacing": "0.01em",
                              "fontWeight": "400"
                      }
              ],
              "display-lg": [
                      "80px",
                      {
                              "lineHeight": "1.0",
                              "letterSpacing": "0.02em",
                              "fontWeight": "400"
                      }
              ]
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries')
  ],
}
