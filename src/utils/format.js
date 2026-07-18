export const fmt = n => n == null || n === '' ? '—' : '$' + Math.round(n).toLocaleString()
