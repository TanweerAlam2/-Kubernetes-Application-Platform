export const byId = (id) => document.getElementById(id);
export function escapeHtml(value='') { return String(value).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
export function initials(name='') { return name.trim().split(/\s+/).slice(0,2).map(x=>x[0]?.toUpperCase()||'').join(''); }
