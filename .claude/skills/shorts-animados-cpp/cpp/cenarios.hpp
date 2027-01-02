// cenarios.hpp : 7 lugares base do Mentireal, prontos para vestir com os objetos da historia. O protagonista pisa em (0, 0) e a camera trabalha em y negativo.
//   .mundo = [](Mundo& m) { cena_praca(m); caixote(m, {1.6, .4, 0}, {.6, .5, .4}, .2); }, .sol = luz_lugar("praca"), .tons = tons_lugar("praca")
//   Para nao repetir lugar entre videos: mude o giro do ceu, as cores, o que esta atras e o objeto perto da lente.
#pragma once
#include "historia.hpp"
inline V3 luz_lugar(const string& l) { if (l == "tarde") return {.62, .40, -.36}; if (l == "noite") return {.45, .45, -.75}; if (l == "sala" || l == "salao") return {.45, .60, -.66}; return {-.55, .52, -.65}; }
inline Tons tons_lugar(const string& l) {
  if (l == "noite") return {.csombra = "#2A2A6E", .esc = "#4A4A98", .luz = "#C8D4FF", .ar = {"#7A84D0", 20, 260, .42}, .florada = .30, .vinheta = .28};
  if (l == "tarde") return {.csombra = "#5A2A5E", .esc = "#8A4A88", .luz = "#FFC890", .ar = {"#F0A088", 26, 380, .45}, .florada = .28, .vinheta = .22};
  if (l == "sala" || l == "salao") return {.csombra = "#4A2A3E", .esc = "#8A5A78", .luz = "#FFDFA0", .ar = {"#E8C49A", 30, 400, .15}, .florada = .24, .vinheta = .26};
  if (l == "deserto") return {.csombra = "#7A3A5E", .esc = "#8A5A98", .luz = "#FFE2AE", .ar = {"#F4B98C", 30, 420, .42}, .florada = .24, .vinheta = .20};
  if (l == "floresta") return {.csombra = "#2E3E5E", .esc = "#4E6A88", .luz = "#F4FFC8", .ar = {"#C8E4D0", 14, 130, .50}, .florada = .26, .vinheta = .24};
  return {.csombra = "#4A3A6E", .esc = "#7A5A98", .luz = "#FFEBC4", .ar = {"#E6D4E4", 26, 260, .45}, .florada = .22, .vinheta = .20};
}
inline void cena_praca(Mundo& m, double giro = 40) {
  m.ceu("ceu4_dia", {.amb = "#8EA4F8", .forca = .80, .rot = giro, .chao = "#C8B0B8"}); m.sol(luz_lugar("praca"), 4.2, "#FFEBC8"); m.chapa(-300, -100, 300, 500, 0, mtex("paralele", {.22, .22}, {.rug = .9, .tinta = "#D8C8CC", .nevoa = {"#E8DCE8", 60, 300, 1}}));
  struct P { double x, y, w, h; int t, topo; const char* c; }; const char* T[3] = {"arranha", "arranha2", "fachada"}; for (auto& p : vector<P>{{-20, 20, 12, 26, 2, 0, "#FFE4C0"}, {-8, 25, 10, 20, 1, 2, "#FFD0B8"}, {3, 30, 11, 38, 0, 1, "#E8D4F0"}, {14, 24, 10, 23, 2, 4, "#D8E8F4"}, {26, 21, 12, 30, 0, 0, "#FFD0B8"}, {-34, 38, 14, 40, 1, 1, "#E8D4F0"}, {38, 40, 14, 44, 0, 3, "#FFE4C0"}}) predio(m, {p.x, p.y, 0}, p.w, p.w, p.h, T[p.t], p.c, p.topo);
  for (int s : {-1, 1}) { arv(m, {s * 6.4, 8, 0}, 1.25, s + 4); arv(m, {s * 11, 10, 0}, 1.4, s + 9); poste(m, {s * 3.6, 5, 0}, 4); canteiro(m, {s * 2.9, 3.2, 0}, 1.5, s + 3); }
}
inline void cena_deserto(Mundo& m, double giro = 60) {
  m.ceu("ceu4_dia", {.amb = "#7C94F4", .forca = .62, .rot = giro, .chao = "#C9724E"}); m.sol(luz_lugar("deserto"), 4.6, "#FFE0B4"); m.chapa(-900, -900, 900, 900, 0, chao4({"#C27A48", "#E0A066", "#F2C68C", "#FCE2B4"}, {.nevoa = {"#F0A878", 60, 700, .75}}));
  serra(m, "#B0608A", 900, 60, 0, 360, 4); serra(m, "#8C5A9A", 600, 30, 0, 360, 5); auto r = estrato("estratos_fogo", {.02, .05}, {"#F2A884", 80, 700, .60}); mesa(m, {-150, 330, -2}, 60, 46, r, 3); mesa(m, {170, 420, -2}, 80, 60, r, 5); mesa(m, {40, 560, -2}, 70, 52, r, 11);
  Sorte s(3); vector<V3> P; vector<double> t; for (int i = 0; i < 1800; i++) P.push_back({s.entre(-8, 8), s.entre(-6, 12), -.005}), t.push_back(s.entre(.015, .08)); pedras(m, P, t, 3, {.pal = {"#B8623C", "#D98A58", "#8A4432", "#E6AA78", "#9C5A4A"}}); cerca(m, {-18, 9, 0}, {18, 9, 0}); frente(m, "seco", {{2.6, 1.6, .5}, {-2.8, 1.2, .6}, {3.4, 3, .5}});
}
inline void cena_floresta(Mundo& m, double giro = 100) {
  m.ceu("ceu4_dia", {.amb = "#8AB4D8", .forca = .72, .rot = giro, .chao = "#6E8A50"}); m.sol(luz_lugar("floresta"), 3.9, "#FFF4C0"); m.chapa(-300, -100, 300, 400, 0, mtex("areia", {.3, .3}, {.rug = .95, .tinta = "#8CA860", .mul = 1.05, .nevoa = {"#C8E4D0", 30, 160, 1}}));
  Sorte s(8); for (int i = 0; i < 30; i++) { double y = 6 + i * 1.25, x = s.entre(3.2, 15 + i * .5) * (i % 2 ? 1 : -1); arvore(m, {x, y, 0}, s.entre(1.5, 2.3), i + 2); }
  vector<V3> P; vector<double> H; for (int i = 0; i < 2600; i++) { double x = s.entre(-12, 12), y = s.entre(-4.5, 14); if (std::fabs(x) < 1.1 && y < 6) continue; P.push_back({x, y, 0}); H.push_back(s.entre(.10, y < 1.5 ? .22 : .40)); } capim(m, P, H, 6, {"#5E9E3E", "#7ABA4C", "#4A8434", "#9CD05E"}); int i = 0; for (V2 k : {V2{-1.7, 1.2}, V2{1.6, .9}, V2{2.3, 1.8}, V2{-2.5, 2.2}}) flor(m, {k.x, k.y, 0}, 1.2, i % 2 ? "#F2B83E" : "#E8524A", i++);
}
inline void cena_noite(Mundo& m, double giro = 20) {
  m.ceu("ceu4_noite", {.amb = "#6C80D0", .forca = .66, .rot = giro, .chao = "#5A5A9C"}); m.sol(luz_lugar("noite"), 2.0, "#B8CCFF"); m.chapa(-600, -300, 600, 700, 0, chao4({"#5E5A6E", "#746E82", "#8C8698", "#ACA6B4"}, {.nevoa = {"#5C6CC0", 40, 380, .85}})); serra(m, "#3E3A7E", 700, 50, 0, 360, 4);
  acende(m, casa(m, {-6.5, 14, 0}, 1.0, .25, "#8A6A8E", "#4A3E72")); acende(m, casa(m, {7.5, 17, 0}, 1.05, -.3, "#7A6A9E", "#5A3E62")); acende(m, casa(m, {.5, 25, 0}, 1.0, 0, "#8A7A9E", "#4A3E72")); arvore(m, {-12, 19, 0}, 2.0, 5); arvore(m, {13, 24, 0}, 2.1, 9); cerca(m, {-16, 8.5, 0}, {16, 8.5, 0});
  poste(m, {2.3, 2.6, 0}, 3.6); m.luz({2.2, 1.6, 3.2}, 85, "#FFC878", .25, true); m.luz({-1.6, -2.4, 2.6}, 34, "#FFD8A8", .5); caixote(m, {-1.7, .9, 0}, {.62, .46, .40}, .15); lampiao(m, {-1.68, .88, .40}, {}, 1.2);
}
inline void cena_tarde(Mundo& m, double giro = 0) {
  m.ceu("ceu4_por", {.amb = "#8A6AD0", .forca = .75, .rot = giro, .chao = "#C9724E"}); m.sol(luz_lugar("tarde"), 4.0, "#FFC08A"); m.chapa(-900, -900, 900, 900, 0, chao4({"#96402E", "#BE5C3C", "#DC8656", "#F0AC74"}, {.tom = .8, .nevoa = {"#F0A088", 60, 700, .75}})); serra(m, "#A24E7E", 900, 60, 0, 360, 15); serra(m, "#7A4A90", 600, 30, 0, 360, 16);
  trigo(m, {-15, 15, 3.4, 24}, 24000, 2); casa(m, {-7.5, 26, 0}, 1.15, .25); cata(m, {6.5, 27, 0}, 9.5, 20, .06); arvore(m, {-10, 22, 0}, 2.0, 22); arvore(m, {9, 25, 0}, 2.1, 25); cerca(m, {-16, 3.1, 0}, {16, 3.1, 0});
}
inline void cena_sala(Mundo& m, const string& parede = "#D8E4FF") {
  m.ceu("ceu4_dia", {.amb = "#B4B0F0", .forca = .62, .chao = "#B09080"}); m.sol(luz_lugar("sala"), 1.0, "#FFE0B0", 2); m.luz({-2.4, -1.8, 3.6}, 85, "#FFD08A", .3, true); m.luz({2.6, -2.2, 2.6}, 60, "#FFE2B8", .4); m.luz({0, 1.0, 3.4}, 40, "#FFE8C0", .3);
  m.chapa(-9, -10, 9, 4, 0, mtex("parquet", {.45, .45}, {.rug = .55, .esp = .4, .tinta = "#D89A68", .mul = 1.4})); m.caixa({18, .2, 11}, {0, 3.6, 5.5}, mtex("damasco_az", {.5, .5}, {.rug = .9, .tinta = parede, .mul = 1.5}), {.bis = 0, .eixo = 0}); m.caixa({18, .12, 1.0}, {0, 3.48, .5}, TB("#B87A50", 1.5), {.bis = .02, .eixo = 0}); m.caixa({18, .16, .08}, {0, 3.46, 1.03}, FD(), {.bis = .02, .eixo = 0});
  auto md = MD(), jan = mat("#CFE6FF", {.emi = 1.0}); for (int s : {-1, 1}) { double x = s * 2.4; m.caixa({1.3, .08, 2.0}, {x, 3.46, 2.45}, jan, {.bis = 0}); m.juntas({{{.09, .16, 2.1}, {x - .66, 3.42, 2.45}}, {{.09, .16, 2.1}, {x + .66, 3.42, 2.45}}, {{.06, .14, 2.0}, {x, 3.42, 2.45}}, {{1.4, .16, .09}, {x, 3.42, 3.46}}, {{1.4, .16, .09}, {x, 3.42, 1.44}}, {{1.3, .14, .06}, {x, 3.42, 2.45}}}, md); }
  m.caixa({2.2, .8, .10}, {-2.7, 2.2, .82}, md, {.bis = .02, .eixo = 0}); for (int a : {-1, 1}) m.caixa({.12, .6, .78}, {-2.7 + a * .95, 2.2, .39}, md); lampiao(m, {-3.2, 2.2, .87}, {}, 1.2); barril(m, {2.7, 2.5, 0});
}
inline void cena_salao(Mundo& m) {
  m.ceu("ceu4_dia", {.amb = "#A890D8", .forca = .34, .chao = "#A08078"}); m.sol(luz_lugar("salao"), .9, "#FFE8C0", 2); m.luz({-3, -2.5, 4}, 60, "#FFD8A0", .4, true); m.luz({3, -2, 3.4}, 40, "#FFE8C8", .5); m.chapa(-14, -12, 14, 40, 0, mtex("xadrez", {.40, .40}, {.rug = .45, .esp = .4, .tinta = "#E8C8A8", .mul = .8})); palacio(m, 24, 11, 9);
  for (int s : {-1, 1}) { canteiro(m, {s * 3.0, 3.0, 0}, 1.4, s + 5); poste(m, {s * 4.2, 4.6, 0}, 3.4); }
}
