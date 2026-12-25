const v = (n) => `rgb(var(--${n}) / <alpha-value>)`;
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: { colors: {
    bg: v('bg'), panel: v('panel'), ink: v('ink'), mute: v('mute'),
    violet: '#9B7CFF', coral: '#FF5C70', mint: '#65D6A5'
  } } },
  plugins: []
};