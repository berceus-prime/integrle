export function $(id: string): HTMLElement {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing element #${id}`);
  return el;
}

export const esc = (s: unknown): string =>
  String(s).replace(/[&<>"']/g, (c) => "&#" + String(c.charCodeAt(0)) + ";");
