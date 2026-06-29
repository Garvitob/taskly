// Tailwind CSS v3 configuration scoped to the src/ tree.
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        board: {
          todo: "#64748b",
          progress: "#2563eb",
          done: "#16a34a",
        },
      },
    },
  },
  plugins: [],
};
