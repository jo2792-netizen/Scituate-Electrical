// Tiny inline formatter for copy strings: [text](/path/) becomes an internal link.
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const md = (s: string) =>
  esc(s).replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, '<a class="link font-semibold" href="$2">$1</a>');
export const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');
export const updated = { iso: '2026-12-17', label: 'December 2026' };
