// Curvas de movimento (módulo separado: historia.js e motor.js importam daqui sem ciclo)
export const lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const suave = u => { u = lim(u); return u * u * u * (u * (u * 6 - 15) + 10); };
export const chega = u => 1 - Math.pow(1 - lim(u), 3);
export const mola = u => u <= 0 ? 0 : 1 - Math.exp(-6 * u) * Math.cos(11 * u);
export const entre = (t, a, b) => lim((t - a) / (b - a));

// chegada: a câmera percorre quase tudo no primeiro terço e depois só deriva (o corte já entra em movimento e nunca para)
export const chegada = u => .74 * (1 - Math.pow(1 - lim(u / .42), 3)) + .26 * lim(u);
export const arranca = u => .3 * lim(u) + .7 * Math.pow(lim((u - .45) / .55), 3); // deriva e dispara no fim, para sair em chicote
