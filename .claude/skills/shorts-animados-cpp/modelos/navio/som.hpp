// som.hpp : teste 6. gritos gravados, casco que rasga, multidao, debaixo d'agua, engasgo
#pragma once
#include <som.hpp>
namespace audio {
inline Som mar4_(double d, double sem) { return norm(pf(branco(d, sem), 140, 1500).cada([](double t) { return .45 + .55 * std::pow(.5 + .5 * std::sin(t * 1.5), 2); })); }
inline Som quebra_(double sem) { return norm(baque(.28, 120, sem) + norm(pf(branco(.22, sem + 3), 250, 2200).cada([](double t) { return std::exp(-t / .045); })) * .7); }
inline Som apito_(double d) { return norm(onda(d, [](double) { return 98.; }, [d](double p, double t) { return (std::sin(p) + .6 * std::sin(1.5 * p) + .4 * std::sin(2 * p) + .25 * std::sin(3 * p)) * min(1., t * 6) * min(1., (d - t) * 5); })); }
inline Som helice_(double d) { return norm(pf(branco(d, 4), 60, 900).cada([](double t) { double f = 3.4 * t + .35 * t * t; return .15 + .85 * std::pow(.5 + .5 * std::sin(2 * PI * f), 3); })); }
inline Som vidro5_(double sem) { return norm(pf(branco(.5, sem), 2600, 9000).cada([](double t) { return std::exp(-t / .10) * (.5 + .5 * std::sin(t * 190)); })); }
/// gritos gravados por gente de verdade (dominio publico, ver vozes/licenca_*.txt na skill). tom muda pouco, para nao virar efeito
inline const Som& gravado(const string& n) { static map<string, Som> M; auto i = M.find(n); if (i == M.end()) { Som x = le_som(PASTA_SKILL() / "vozes" / (n + ".wav"), true); i = M.emplace(n, norm(x)).first; } return i->second; }
inline Som voz_(const string& nome, double tom = 1, double fim = 0) { const Som& x = gravado(nome); size_t N = size_t(x.size() / tom) - 2; Som y(N); for (size_t i = 0; i < N; i++) { double p = i * tom; size_t k = size_t(p); double f = p - k, a = x.a[k > 0 ? k - 1 : 0], b = x.a[k], c = x.a[min(k + 1, x.size() - 1)], d = x.a[min(k + 2, x.size() - 1)]; y.a[i] = b + .5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a))); } double D = y.dur(); if (fim > 0 && fim < D) { y.a.resize(size_t(n(fim))); D = fim; } return y.cada([D](double t) { return min(1., (D - t) / .06); }); }
/// multidao: as mesmas pessoas em lugares diferentes, longe do microfone (menos agudo), sem eco
inline Som turba(double d, int nv, double sem) { static const char* V[9] = {"m1", "m2", "m3", "m4", "h3", "h4", "h5", "h6", "h7"}; Som y(size_t(n(d))); y.b.assign(y.a.size(), 0.); Sorte g(uint64_t(sem) + 5); int ult = -1; for (int i = 0; i < nv; i++) { int k = g.inteiro(0, 8); if (k == ult) k = (k + 4) % 9; ult = k; Som x = pb(voz_(V[k], g.entre(.90, 1.12)), g.entre(2600, 5200)); double t = (i + g.entre(0, .8)) * max(.1, d - 1.1) / nv, pn = (g.entre(-.9, .9) + 1) * PI / 4, v = g.entre(.35, 1); size_t o = size_t(n(t)); for (size_t q = 0; q < x.size() && o + q < y.a.size(); q++) { y.a[o + q] += x.a[q] * v * std::cos(pn); y.b[o + q] += x.a[q] * v * std::sin(pn); } } return norm(y); }
inline Som corre_(double d, int pes, double sem) { Som y(size_t(n(d))); y.b.assign(y.a.size(), 0.); Sorte g(uint64_t(sem) + 77); for (int i = 0; i < pes; i++) { double t = g.entre(0, .2), pas = g.entre(.20, .27), pn = (g.entre(-.8, .8) + 1) * PI / 4, v = g.entre(.3, 1), f = g.entre(130, 260); for (int k = 0; t < d - .15; k++, t += pas * g.entre(.93, 1.07)) { Som x = passo(k + i * 50, f); size_t o = size_t(n(t)); for (size_t j = 0; j < x.size() && o + j < y.a.size(); j++) { y.a[o + j] += x.a[j] * v * std::cos(pn); y.b[o + j] += x.a[j] * v * std::sin(pn); } } } return norm(y); }
/// puxar o ar com forca, e tossir agua
inline Som engasgo(double d, double sem) { return norm(molda(d, [d](double t, double f) { double u = t / d; return banda(f, 1100 + 900 * u, .5) + .6 * banda(f, 2900 + 500 * u, .4); }, sem).cada([d](double t) { return std::pow(std::sin(PI * std::pow(min(1., t / d), .7)), 1.2) * (.8 + .2 * std::sin(t * 230)); })); }
inline Som tosse(double sem) { double d = .26; return norm(molda(d, [](double, double f) { return banda(f, 750, .7) + .5 * banda(f, 2300, .5); }, sem).cada([](double t) { return sobe(t, .006) * std::exp(-t / .055); })); }
inline Som coracao_(double sem) { return norm(baque(.22, 48, sem) + junta(Som(size_t(n(.17))), baque(.2, 42, sem + 1) * .7)); }
inline void som(Mesa& M) {
  M.pancadas = {{172, 12, 1.0}, {227, 14, 1.0}, {500, 6, .6}, {621, 14, 1.0}}; M.cam = -14; M.volume = -2; auto& X = M.X; const double SECO = -60, AR = -30;   // gritos sem eco: ao ar livre a voz nao volta
  X.amb(mar4_(3.6, 2), 0, 108, -21); X.amb(mar4_(2.2, 5), 108, 170, -28); X.amb(mar4_(7.4, 7), 430, 640, -23); X.amb(mar4_(4.6, 9), 700, 824, -20);
  X(apito_(1.3), 6, -17, .3); X(tinido(520, .8, 3), 24, -20, -.3); X(gemido(1.2, 60, 1.3, 3), 60, -19); for (int q : {40, 62, 80, 92, 101}) X(baque(.24, 50, q % 5), q, -13); X(baque(.6, 48, 2), 10, -11);
  for (int i = 0; i < 15; i++) X(norm(pf(branco(.10, i + 3), i % 2 ? 1900 : 2500, 6500).cada([](double t) { return std::sin(PI * min(1., t / .10)); })), 117 + i * 3, -16, i % 2 ? .25 : .05); X(pop(420, 760), 122, -20, -.3); X(tinido(1500, .4, 3), 146, -23, -.3);
  // B
  X(gravado("x0"), 172, -1, 0, AR); X(explode(2.4, 3), 172, -2); X(baque(1.2, 34, 5), 172, -2); X(rolar(1.6, 4), 175, -13); for (int i = 0; i < 6; i++) X(tinido(900 + 240 * ((i * 3) % 5), .4, i), 178 + i * 4, -18, i % 2 ? .4 : -.4); X(passa(.5, .3, 300, 3000, .8, 5), 186, -11); X(quebra_(4), 196, -9); X(tinido(1250, .5, 6), 206, -14, -.2); X(fibra(.6, 4), 200, -9); X(gemido(.9, 70, 1.5, 4), 200, -13);
  X(voz_("m3"), 179, -5, .4, SECO); X(voz_("h6"), 186, -6, -.5, SECO); X(voz_("m2", 1.04), 205, -9, .2, SECO);
  // C
  X(gravado("x4"), 227, 0, 0, AR); X(explode(2.8, 8), 227, -2); X(baque(1.3, 30, 7), 227, -1); X(rolar(2.4, 6), 231, -12); X(metal_(44, 1.4, .8, {}), 236, -15); X(crepita(3.6, 70, 7, 8.0), 236, -14); X(passa(.5, .3, 300, 3200, .8, 7), 240, -12, .3); X.amb(turba(3.9, 9, 4), 240, 342, -9); for (int q : {253, 268, 283, 298}) X(vapor(.6, 4, .02, .5), q, -16, .2);
  for (int i = 0; i < 9; i++) { X(fibra(.35 + .05 * (i % 3), i + 20), 236 + i * 5, -11 + i * .3, i % 2 ? .3 : -.3); X(tinido(380 + 90 * ((i * 5) % 7), .5, i + 3), 238 + i * 6, -19, i % 2 ? -.4 : .4); } X(gemido(1.6, 46, 1.9, 6), 252, -9); X(quebra_(31), 256, -7); X(metal_(40, .8, .9, {}), 256, -13); X(gemido(1.4, 58, 1.7, 9), 276, -10); X(quebra_(33), 278, -6); X(baque(.8, 38, 3), 278, -4); X(fibra(.8, 35), 279, -8); X(quebra_(37), 302, -9); X(bigorna(1.0, 310, 5), 303, -18, .3); for (int i = 0; i < 8; i++) X(madeira(170 + i * 45, .2, i), 262 + i * 9, -15, i % 2 ? .4 : -.3);
  X(voz_("m4"), 262, -8, -.4, SECO); X(voz_("h5"), 290, -8, .4, SECO); X(voz_("h3"), 316, -9, -.3, SECO);
  X(passa(.40, .20, 400, 3600, .8, 5), 336, -9);
  // K
  X.amb(corre_(3.2, 9, 3), 338, 432, -13, .1); X.amb(turba(3.2, 9, 9), 338, 432, -11, .1); for (int i = 0; i < 4; i++) { int q = 346 + i * 22; X(gravado(i % 2 ? "x8" : "x0"), q, -5, .25, AR); X(explode(1.1, 40 + i), q, -8, .25); X(vidro5_(i + 3), q, -9, .4); X(vidro5_(i + 9), q + 5, -15, .1); X(baque(.6, 44, i), q, -5); } X(crepita(3, 60, 9, 8.0), 346, -17, .2);
  X(voz_("h7"), 344, -3, -.5, SECO); X(voz_("m3", 1.03), 358, -4, .5, SECO); X(voz_("h4"), 380, -5, -.3, SECO); X(voz_("m2"), 395, -5, .3, SECO); X(voz_("h6", .96), 408, -5, -.5, SECO); X(voz_("m1"), 418, -3, .1, SECO);
  // L: pula no bote, corda corre, bate na agua
  X.amb(corre_(1.0, 3, 6), 430, 454, -14, .05); X.amb(turba(2.8, 6, 23), 432, 516, -14, .1); X(boing(.3, 150), 452, -20); X(voz_("m1", 1.03), 453, -5, 0, SECO); X(quebra_(3), 464, -9); X(madeira(150, .3, 5), 464, -6); X(gemido(.5, 120, 1.3, 3), 466, -15);
  X(norm(molda(1.05, [](double t, double f) { return banda(f, 1500 + 900 * t, .5); }, 4).cada([](double t) { return .6 + .4 * std::sin(2 * PI * (22 + 16 * t) * t); })), 470, -11, .2); for (int i = 0; i < 9; i++) X(madeira(420 + (i % 3) * 60, .08, i), 470 + i * 3.2, -17, i % 2 ? .4 : -.2); X(metal_(54, .5, .7, {}), 471, -20); X(voz_("m4", 1.05, .55), 480, -9, 0, SECO);
  X(vapor(.9, 4, .008, .45), 500, -4); X(baque(.6, 60, 2), 500, -3); X(quebra_(8), 500, -8); X(vapor(.6, 6, .02, .3), 506, -12, -.3);
  // D: calma falsa, a helice puxa
  X.amb(helice_(3.4), 520, 621, -13); X(tinido(1700, .4, 3), 524, -24); X(boing(.35, 130), 546, -19); X(gemido(1.0, 48, 1.4, 7), 540, -14);
  // P: o coracao acelera, as pas chegam
  { double q = 550; int i = 0; while (q < 610) { X(coracao_(i++ % 4), q, -7 + (q - 550) * .05, 0, SECO); q += max(7., 17 - (q - 550) * .18); } } for (int i = 0; i < 9; i++) { double q = 570 + 52 * (1 - std::pow(1 - i / 9., 1.4)); X(passa(.32, .16, 90, 900 + i * 90, .9, i), q, -15 + i * 1.1, i % 2 ? .4 : -.4); X(baque(.2, 58, i % 5), q + 4, -13 + i * .8); }
  X(passa(.35, .2, 300, 2200, .8, 8), 600, -14, .4); X(engasgo(.40, 3), 598, -12, 0, SECO); X(voz_("m3", 1.0), 611, -3, 0, SECO); X(passa(.6, .3, 300, 2600, .8, 9), 611, -13);
  X(quebra_(5), 621, 0); X(quebra_(9), 623, -2, .4); X(quebra_(12), 626, -4, -.4); X(gravado("x8"), 621, -7, 0, AR); X(madeira(120, .4, 4), 621, -2); X(baque(.9, 40, 8), 621, -1); X(fibra(.7, 5), 622, -5); X(bigorna(.8, 260, 3), 621, -13); for (int i = 0; i < 9; i++) X(madeira(200 + i * 35, .15, i), 627 + i * 1.5, -11 - i * .5, i % 2 ? .5 : -.5);
  X(vapor(.8, 4, .008, .4), 636, -2); X(baque(.5, 70, 2), 636, -3);
  // S: debaixo d'agua so grave, bolha e coracao. Nenhuma voz
  X(baque(.7, 40, 4), 638, -6); X.amb(norm(pb(branco(2.4, 6), 200)), 637, 700, -15, .06); X.amb(norm(pb(helice_(2.2), 260)), 640, 700, -13, .08); for (int i = 0; i < 26; i++) X(pop(170 + (i * 37 % 9) * 40, 360 + (i * 53 % 9) * 60), 638 + i * 2.2, -18 - (i % 4) * 2, (i % 5) * .3 - .6, SECO); for (int q : {646, 658, 669, 679, 688}) X(coracao_(q % 4), q, -7, 0, SECO); X(gemido(1.4, 38, 1.3, 14), 655, -15);
  // E: sobe, puxa o ar, nada, afunda, agarra a tabua
  X(vapor(.8, 4, .01, .5), 707, -5); X(engasgo(.62, 4), 709, -5, 0, SECO); int st[6] = {719, 726, 733, 752, 759, 766}; for (int i = 0; i < 6; i++) { X(vapor(.35, i + 6, .006, .16), st[i], -10, i % 2 ? -.3 : .3); X(baque(.16, 110, i), st[i], -15, i % 2 ? -.3 : .3); X(engasgo(.26, i + 30), st[i] + 3, -14, 0, SECO); }
  for (int i = 0; i < 8; i++) X(pop(200 + i * 30, 420 + i * 40), 741 + i * 1.3, -17, 0, SECO); X(vapor(.5, 9, .01, .3), 750, -8); X(engasgo(.5, 8), 753, -7, 0, SECO);
  X(quebra_(2), 769, -10); X(madeira(210, .3, 4), 769, -9); X(tosse(3), 777, -7, 0, SECO); X(tosse(5), 783, -8, 0, SECO); X(tosse(8), 790, -11, 0, SECO); X(vapor(.3, 3, .01, .12), 779, -15);
  // o navio indo embora no fundo
  X(gemido(2.2, 40, 1.7, 21), 712, -13, -.2); X(metal_(38, 1.6, .7, {}), 730, -20, -.2); X(gemido(1.8, 34, 1.9, 25), 765, -13, -.2); X(rolar(3.0, 8), 725, -19); X(apito_(1.5) * .8, 748, -24, -.3);
  X(tinido(2100, 1.0, 4), 797, -10); X(tinido(2640, .9, 6), 800, -14, .2); X(quebra_(2), 801, -4); X(baque(.4, 70, 3), 801, -5);
  auto& m = M.musica(30, 0); auto tenso = [&](double a, double b, double g0, double g1) { const char* F[] = {"C4", "D#4", "F#4", "G4"}; int K = int((b - a) * 4); for (int i = 0; i < K; i++) { double u = double(i) / K; m.toca("cordas", arco, a + i * .25, i % 2 ? "G3" : F[(i / 4) % 4], .2, .5 + u * .4, g0 + (g1 - g0) * u); if (i % 2 == 0) m.toca("perc", bumbo, a + i * .25, {}, 0, .45 + .25 * u, -15); } };
  for (int i = 0; i < 14; i++) m.toca("cordas", arco, i * .25, i % 2 ? "G2" : i > 9 ? "D#3" : "C3", .22, .35 + i * .035, -13);
  const char* A[] = {"E4 G4 C5", "D4 G4 B4"}; for (int i = 0; i < 4; i++) { m.toca("baixo", baixo, 3.6 + i * .5, i % 2 ? "G2" : "C3", .4, .8, -14); m.ac("dedo", pizz, 3.85 + i * .5, A[i / 2], .2, como(.8, -16, .2)); } m.mel("sopro", fagote, 3.6, "C4:.25! E4:.25 G4:.5 E4:.25 G4:.25 C5:.5!", como(1, -17, -.15, -10), 1);
  tenso(6.4, 11.2, -16, -14); tenso(11.4, 14.2, -14, -12); tenso(14.5, 16.6, -14, -12); m.mel("sopro", metal_, 11.4, "C4:.5! C4:.5 D#4:.5 C4:.5 F#4:.75!", como(1, -19, .1, -12));
  // D + P: sobe ate o choque e corta
  { const char* F[] = {"C4", "D4", "D#4", "F4", "F#4", "G4", "G#4", "B4"}; for (int i = 0; i < 26; i++) { double a = 17.5 + i * .12; m.toca("cordas", arco, a, i % 2 ? "G3" : F[min(7, i / 3)], .11, .45 + i * .02, -17 + i * .25); if (i % 4 == 0) m.toca("perc", bumbo, a, {}, 0, .5 + i * .015, -14); } m.toca("cordas", arco, 19.0, "C3", 1.6, .8, -14); }
  for (int i = 0; i < 4; i++) m.toca("cordas", arco, 21.6 + i * .45, i % 2 ? "D#3" : "C3", .45, .4, -18);
  for (int i = 0; i < 9; i++) m.toca("cordas", arco, 23.7 + i * .25, i % 2 ? "G3" : i > 5 ? "E4" : "D#4", .2, .5, -17);
  m.mel("cel", celesta, 26.55, "C6:.2! E6:.2 G6:.3!", como(1, -15, .1, -10)); m.mel("sopro", fagote, 26.72, "G3:.2! C4:.45!", como(1, -13, -.1, -10), 1); m.toca("baixo", baixo, 26.92, "C3", .45, .9, -12);
}
}  // namespace audio
