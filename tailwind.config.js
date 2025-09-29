/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"],
  theme: {
    extend: {
       keyframes: {
          typing: {
            "0%": {
              width: "0%",
              visibility: "hidden"
            },
            "100%": {
              width: "200%"
            }
          },

        },
        animation: {
          typing: "typing 1s steps(20) infinite alternate"
        }
      }
  },


  plugins: [require('daisyui'),],
}

