// som.hpp : ep. 6, com a voz por cima. gritos gravados, casco que rasga, multidao, debaixo d'agua, engasgo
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
inline Som miau_(double d) { return norm(onda(d, [d](double t) { double u = t / d; return 520 + 330 * std::sin(PI * std::pow(u, .6)) - 120 * u; }, [d](double p, double t) { double u = t / d; return (std::sin(p) + (.7 * std::sin(PI * u)) * std::sin(2 * p) + .35 * std::sin(3 * p)) * min(1., t * 14) * min(1., (d - t) * 6); })); }
inline Som papel4_(double sem) { return norm(pf(branco(.16, sem), 900, 5200).cada([](double t) { return std::exp(-t / .035) * (1 - std::exp(-t / .004)); }) + baque(.16, 150, sem) * .35); }
inline Som riso_(int k, double sem) { Som y(size_t(n(k * .15 + .2))); for (int i = 0; i < k; i++) y = y + junta(Som(size_t(n(i * .15))), gente_(.13, 3, sem + i)); return norm(y); }
/// rosnado baixinho, a pista que se escuta
inline Som rosna_(double d, double sem) { return norm(pb(ronco(d, sem), 700)); }
inline Som gole_(double sem) { return norm(pop(180 + 20 * sem, 420) + junta(Som(size_t(n(.10))), pop(150, 360) * .8)); }
/// pedaco de uma gravacao, sem efeito nenhum
inline Som trecho_(const string& nome, double a, double b) { const Som& x = gravado(nome); size_t i = size_t(n(a)), j = min(x.size(), size_t(n(b))); Som y(j - i); for (size_t k = i; k < j; k++) y.a[k - i] = x.a[k] * min(1., double(j - k) / n(.03)); return y; }
inline void som(Mesa& M) {
  M.pancadas = {{348, 6, .5}, {432, 6, .5}, {632, 5, .4}, {800, 7, .6}, {856, 6, .5}, {1021, 8, .7}, {1239, 6, .5}, {1438, 5, .4}}; M.cam = -18; M.volume = -3; auto& X = M.X; const double SECO = -60;
  auto corrida = [&](int a, int b, double v, double pas = 7) { int k = 0; for (double q = a; q < b; q += pas, k++) X(passo(k, 170), q, v, k % 2 ? .25 : -.25); };
  // o desafio
  X.amb(gente_(3.0, 24, 3), 0, 43, -28); for (int i = 0; i < 4; i++) X(pop(320 + i * 90, 800), 6 + i * 6, -16, -.5 + i * .33);
  X.amb(motor(2.0, 24, 3), 43, 80, -22); for (int q : {57, 71}) X(trecho_("fom_a", 0, .27), q, -11, .1, SECO);
  X(ronco(.8, 3), 84, -13); X.amb(cigarra(1.2, 3), 80, 108, -40); X(gravado("au_a"), 108, -9, -.15, SECO); X(gravado("au_b"), 119, -14, .35, SECO); X(gravado("au_f"), 147, -6, .1, SECO); corrida(108, 156, -20, 5);
  X(tinido(1700, .3, 3), 160, -18); for (int i = 0; i < 3; i++) X(gole_(i), 177 + i * 6, -11); X(boing(.5, 150), 196, -15);
  X(passa(.5, .3, 400, 2600, .8, 3), 212, -18); X(brilho_(), 218, -17); X(brilho_({"E6", "G6", "C7"}), 252, -18); for (int i = 0; i < 4; i++) X(pop(380 + i * 110, 1000), 270 + i * 4, -14, -.5 + i * .33);
  // 1904
  X.amb(gente_(3.0, 24, 5), 312, 378, -29); X(tiro(2), 347, -8, -.3); X(viva(1.0, 4), 350, -19); corrida(350, 405, -18, 3.5); X.amb(cigarra(2.0, 4), 405, 455, -36); X(rolar(.8, 3), 404, -24); X(vapor(.3, 3, .004, .1), 432, -12, .4); X(vidro5_(3), 432, -9, .4);
  // carona
  corrida(455, 474, -17); X(gemido(.5, 150, 1.2, 4), 474, -17); X.amb(motor(1.6, 24, 4), 480, 522, -21); X(trecho_("fom_a", 0, .27), 482, -8, -.2, SECO); X(trecho_("fom_a", 0, .27), 489, -9, -.1, SECO); X(freada(.35, 3), 490, -18, -.2); X(boing(.35, 220), 497, -16); X(madeira(180, .25, 3), 506, -13); X(vapor(.3, 5, .004, .1), 511, -17, -.4);
  // maca e soneca
  X(estalo(700, 2200, .05), 529, -12); X(quebra_(4), 547, -9); X(boing(.4, 130), 562, -18); X(gemido(.9, 58, 2.2, 5), 588, -8); X(gemido(.5, 74, 1.8, 6), 606, -11); X(baque(.4, 62, 4), 632, -9); X(capim(.4, 3), 630, -18); X(ronco(.9, 4), 647, -12); X.amb(cigarra(1.6, 5), 617, 669, -40);
  // cachorros
  corrida(669, 713, -17); X(rosna_(.5, 5), 697, -12, -.5); X(gravado("au_c"), 702, -9, -.35, SECO); X(gravado("au_d"), 720, -8, -.1, SECO); X(gravado("au_f"), 737, -11, -.2, SECO); corrida(713, 741, -16, 4);
  // veneno
  X(baque(.25, 90, 3), 754, -15); X(pop(900, 500), 757, -15); X(gemido(.4, 190, 1.2, 3), 776, -20); X(baque(.4, 60, 4), 800, -9); X(papel4_(4), 816, -20); X(tinido(2100, .4, 4), 823, -16); X(baque(.3, 95, 5), 856, -8); X(tinido(1500, .5, 5), 856, -14); X(brilho_({"C6", "D#6", "F#6"}), 876, -19);
  X(estalo(900, 3000, .05), 900, -11); X(estalo(700, 2600, .05), 904, -10); X(pop(500, 180), 908, -10); X(vapor(.6, 6, .02, .3), 926, -17); X(pop(260, 700), 928, -16); X(pop(300, 800), 935, -17); X(baforada(.3, 4), 944, -12);
  // campeao falso
  X.amb(gente_(3.0, 26, 6), 952, 1021, -27); corrida(952, 1021, -18); X(viva(1.2, 5), 988, -17); X(aplauso(1.2, 5), 992, -21); X(papel4_(6), 990, -12); X(viva(1.3, 7), 1021, -15); X(aplauso(1.3, 6), 1024, -20); X(pop(500, 1100), 1066, -13, .3); X(motor(.5, 24, 6), 1070, -23, .3); X(espanto(.7, 3), 1086, -20); X(tinido(1300, .4, 3), 1090, -17, -.3);
  X.amb(norm(vento(2.0, 8)), 1103, 1160, -33); X(coracao_(3), 1124, -14); X(coracao_(4), 1140, -13); X(passa(.5, .35, 200, 1500, .8, 4), 1142, -16);
  // campeao de verdade
  X(viva(1.4, 9), 1172, -18); corrida(1156, 1250, -21, 9); for (int i = 0; i < 12; i++) X(zunido(.10, 700, 1300, i), 1210 + i * 3.2, -21, i % 2 ? .3 : -.3); X(viva(1.0, 11), 1243, -16); X(quebra_(2), 1239, -9); X(baque(.4, 74, 3), 1239, -9);
  X(ronco(.35, 6), 1262, -16); X(boing(.4, 260), 1273, -12); corrida(1290, 1322, -15, 4); X(tinido(2300, .7, 5), 1292, -16); X(passa(.3, .1, 400, 2400, .8, 5), 1288, -18);
  // a pergunta
  X(tinido(1700, .4, 3), 1326, -22); X.amb(gente_(2.0, 20, 8), 1352, 1401, -28); for (int i = 0; i < 4; i++) X(pop(380 + i * 110, 1000), 1356 + i * 5, -15, -.5 + i * .33); for (int i = 0; i < 5; i++) X(zunido(.14, 800, 1500, i), 1358 + i * 9, -21, i % 2 ? .4 : -.4);
  X(quebra_(2), 1438, -7); X(baque(.4, 74, 3), 1438, -8); X(estalo(500, 1800, .05), 1457, -9, .3); X(tinido(2500, .5, 6), 1458, -14, .3); X(gravado("au_e"), 1468, -9, .4, SECO); X(corre_(.6, 2, 5), 1466, -18, .5);
  // musica: meio segundo por tempo
  auto& m = M.musica(15, 0); auto T = [](double q) { return q / 15.; }; auto anda = [&](double b0, double b1, const char* b[], const char* a[], int n_, double vb, double va, bool bate) { int k = 0; for (double t = b0; t < b1 - .01; t += 1, k++) { int c = (k / 2) % n_; m.toca("baixo", baixo, t, b[c], .5, .9, vb); m.ac("dedo", pizz, t + .5, a[c], .3, como(.8, va, .2)); if (bate) { m.toca("perc", bumbo, t, {}, 0, k % 2 ? .4 : .7, -19); m.toca("perc", caixa_, t + .5, {}, 0, .35, -27); m.toca("perc", caixa_, t + .75, {}, 0, .22, -29); } } };
  auto tensa = [&](double b0, double b1, const char* p, double v0, double v1) { int k = 0; for (double t = b0; t < b1; t += .25, k++) { double u = (t - b0) / (b1 - b0); m.toca("cordas", arco, t, k % 2 ? p : (k / 8 % 2 ? "D#4" : "C4"), .22, .5 + .4 * u, v0 + (v1 - v0) * u); if (k % 4 == 0) m.toca("perc", bumbo, t, {}, 0, .5 + .4 * u, -17); } }; auto calma = [&](double b, const char* a, double d, double v) { m.ac("cordas", arco, b, a, d, como(.6, v, 0)); };
  const char *B1[] = {"A2", "A2", "D3", "E3"}, *A1[] = {"A3 C4 E4", "A3 C4 E4", "A3 D4 F4", "G#3 B3 E4"}; const char *B2[] = {"C3", "A2", "F2", "G2"}, *A2[] = {"E4 G4 C5", "E4 A4 C5", "F4 A4 C5", "D4 G4 B4"};
  auto toque = [&](const char* i, auto f, double q, const char* n, double v, double p = .1) { m.mel(i, f, T(q), n, como(1, v, p, -8)); };
  anda(T(0), T(213), B2, A2, 4, -16, -19, true); m.mel("sopro", assobio, T(3), "G4:.5 E4:.5 G4:.5 C5:1", como(1, -25, .15, -10), 1); toque("sopro", fagote, 82, "C4:.25! B3:.25 A#3:.25 A3:.6!", -18, -.1); toque("sopro", fagote, 160, "E3:.5! D#3:.5 E3:.5 C3:1", -20, -.1);
  tensa(T(216), T(266), "G3", -22, -17); toque("cel", celesta, 270, "C5:.25! D5:.25 E5:.25 G5:.6!", -20, .2); M.M.back()->mudo.push_back({292, 312});
  toque("sopro", metal_, 314, "G4:.5! G4:.25 G4:.25 C5:1!", -19); anda(T(348), T(466), B2, A2, 4, -15, -18, true); toque("sopro", metal_, 352, "C4:.5! E4:.5 G4:.5 C5:1! A4:.5 G4:.5", -21); toque("sopro", fagote, 456, "E4:.5! D4:.5 C4:.5 A3:.5!", -18, -.1); anda(T(494), T(524), B2, A2, 4, -15, -18, true); toque("sopro", metal_, 496, "C5:.25! E5:.25 G5:.7!", -20);
  anda(T(526), T(582), B1, A1, 4, -17, -20, false); toque("sopro", fagote, 588, "E3:.5! D#3:.5 D3:.5 C#3:.6!", -17, -.1); calma(T(620), "C3 G3 E4", 3, -20); m.mel("cel", celesta, T(622), "E5:.5 C5:.5 D5:.5 G4:1", como(1, -21, .1, -6), 1);
  anda(T(670), T(704), B2, A2, 4, -16, -19, true); tensa(T(705), T(741), "G3", -18, -14); anda(T(743), T(796), B1, A1, 4, -18, -21, false); toque("sopro", metal_, 800, "D#4:.25! D4:.5!", -17); anda(T(824), T(855), B1, A1, 4, -17, -20, false);
  tensa(T(858), T(950), "D#3", -21, -15); toque("sopro", fagote, 930, "E3:.25! D#3:.25 D3:.7!", -18, -.1);
  anda(T(954), T(1054), B2, A2, 4, -15, -18, true); toque("sopro", metal_, 958, "C4:.5! E4:.5 G4:.5 C5:.5! G4:.5 C5:1", -20); toque("sopro", metal_, 1022, "C5:.25! E5:.25 G5:1!", -18); toque("dedo", pizz, 1058, "A3:.5 E3:.5 A3:.5 D#3:.5 E3:.5", -20, 0); toque("cel", celesta, 1106, "E5:.5 F5:.5 F#5:.5", -20, .2); M.M.back()->mudo.push_back({1130, 1154});
  toque("sopro", metal_, 1155, "C4:.25! E4:.25 G4:.25 C5:1.2!", -16); anda(T(1168), T(1264), B2, A2, 4, -14, -17, true); toque("sopro", metal_, 1182, "G4:.5! C5:.5 E5:.5 D5:.5 C5:.5 G4:.5 C5:1!", -19); m.mel("sopro", assobio, T(1214), "C5:.5 G4:.5 E4:.5 G4:.5 C5:1", como(1, -25, .15, -10), 1);
  calma(T(1264), "C3 G3 E4", .5, -21); anda(T(1284), T(1321), B2, A2, 4, -15, -18, true); toque("sopro", fagote, 1292, "G3:.25! C4:.25 E4:.6!", -18, -.1); anda(T(1324), T(1350), B1, A1, 4, -17, -20, false); anda(T(1354), T(1400), B2, A2, 4, -16, -19, true); m.mel("cel", celesta, T(1356), "E5:.5 G5:.5 E5:.5 C5:.5 D5:.5 G5:1", como(1, -21, .1, -6), 1);
  m.mel("cel", celesta, T(1404), "E5:.5 G5:.5 C6:1", como(1, -21, .1, -8), 1); toque("sopro", metal_, 1438, "C4:.25! E4:.25 G4:.25 C5:.4!", -19); m.mel("sopro", fagote, T(1460), "G3:.25! C3:.8!", como(1, -16, -.1, -10), 1); (void)SECO;
}
}  // namespace audio
