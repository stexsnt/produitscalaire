/* Réglages Tailwind de la page (version 3.4). */
module.exports = {
      content: ['./index.html'],
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            display: ['"Space Grotesk"', 'sans-serif'],
            sans: ['"Inter"', 'sans-serif'],
            mono: ['"JetBrains Mono"', 'monospace'],
          },
          colors: {
            navy: {
              950: '#060b16',
              900: '#0b1224',
              850: '#111b33',
              800: '#182544',
            },
            neon: {
              cyan: '#06b6d4',
              indigo: '#6366f1',
              emerald: '#10b981',
              coral: '#f43f5e',
              amber: '#f59e0b',
            }
          }
        }
      }
    };
