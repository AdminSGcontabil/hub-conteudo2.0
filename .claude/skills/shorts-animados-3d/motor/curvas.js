// Curvas de movimento (módulo separado: historia.js e motor.js importam daqui sem ciclo)
export const lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const suave = u => { u = lim(u); return u * u * u * (u * (u * 6 - 15) + 10); };
export const chega = u => 1 - Math.pow(1 - lim(u), 3);
export const mola = u => u <= 0 ? 0 : 1 - Math.exp(-6 * u) * Math.cos(11 * u);
export const entre = (t, a, b) => lim((t - a) / (b - a));
