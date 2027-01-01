// biblico.hpp : pele, tunica, panos de cabeca e barba para historias biblicas
#pragma once
#include <vivo.hpp>
#include <objetos.hpp>
#include <verde.hpp>
#include <natureza.hpp>
#include <joias.hpp>
#include <industria.hpp>
inline double fx_(double q, double a, double b) { return suav((q - a) / (b - a)); }
/// tunica com dobras, gola aberta na cor da pele e faixa na cintura
inline Roupa tunica(Tecido cor, const string& faixa_, const string& pele, const string& manto = "") {
  return [=](Canvas& c, double, double b, double h, double t, bool costas) {
    tecido(c, b, h, cor, .25, 1.3); double x = t * .6; for (double u : {-.24, -.09, .10, .23}) c.drawPath(cur({{u * .8 + x * .3, .66 * h}, {u + x * .3, .84 * h}, {u * 1.25 + x * .3, 1.05 * h}}), S(.016, cor[3], .8));
    if (!manto.empty()) { cheio(c, pol({{-b * 1.3, -.2}, {-.02 + x, -.2}, {b * .9 + x, .70 * h}, {b * .45 + x, .78 * h}, {-b * 1.3, .30 * h}}), F(manto), .022); }
    if (!costas) cheio(c, pol({{x - .13, -.2}, {x + .13, -.2}, {x, .20 * h}}), F(pele), .018);
    cheio(c, pol({{-b * 1.2, .55 * h}, {b * 1.2, .57 * h}, {b * 1.2, .67 * h}, {-b * 1.2, .65 * h}}), F(faixa_), .018); cheio(c, pol({{x + .06, .62 * h}, {x + .15, .62 * h}, {x + .19, .90 * h}, {x + .09, .88 * h}}), F(faixa_), .016);
  };
}
/// pano de cabeca com tira. Sem costas = rosto aparece
inline Chapeu lenco(const string& cor, const string& luz, const string& tira, const string& barba = "") {
  return {0, [=](Canvas& c, const Pose& p) {
    double m = limita(p.vira, -.24, .24), k = p.costas ? 0 : 1; if (k && !barba.empty()) cheio(c, cur({{-.47 + m * .3, .02}, {-.40 + m * .6, .20}, {-.20 + m, .33}, {m * 1.15, .335}, {.20 + m, .33}, {.40 + m * .6, .20}, {.47 + m * .3, .02}, {.45, .30}, {.26 + m * .3, .53}, {m * .5, .60}, {-.26 + m * .3, .53}, {-.45, .30}}, true, .8), F(barba), .028);
    Linha fora{{-.50, .50}, {-.60, .20}, {-.56, -.22}, {-.34, -.54}, {0, -.62}, {.34, -.54}, {.56, -.22}, {.60, .20}, {.50, .50}}; Linha dentro = k ? Linha{{.37 + m * .7, .42}, {.415 + m * .5, .05}, {.35 + m, -.20}, {m * 1.2, -.285}, {-.35 + m, -.20}, {-.415 + m * .5, .05}, {-.37 + m * .7, .42}} : Linha{{.30, .62}, {0, .68}, {-.30, .62}};
    fora.insert(fora.end(), dentro.begin(), dentro.end()); cheio(c, cur(fora, true, .75), F(gl({-.45, -.5}, {.5, .3}, {luz, cor, cor})), ESP);
    traco(c, {{-.55, -.20}, {-.30 + m * .6, -.335}, {m, -.385}, {.30 + m * .6, -.335}, {.55, -.20}}, {.085, .095, .100, .095, .085}, TR); traco(c, {{-.55, -.20}, {-.30 + m * .6, -.335}, {m, -.385}, {.30 + m * .6, -.335}, {.55, -.20}}, {.050, .060, .065, .060, .050}, tira);
    c.drawPath(cur({{-.50, .10}, {-.52, .30}, {-.46, .44}}), S(.014, "#3A2B33", .5)); c.drawPath(cur({{.50, .10}, {.52, .30}, {.46, .44}}), S(.014, "#3A2B33", .5)); }};
}
/// cabelo cacheado com fita
inline Chapeu cachos(const string& cor, const string& fita, const string& barba = "") {
  return {0, [=](Canvas& c, const Pose& p) { double m = limita(p.vira, -.24, .24); if (!p.costas && !barba.empty()) cheio(c, cur({{-.47 + m * .3, .02}, {-.38 + m * .6, .22}, {-.18 + m, .335}, {m * 1.15, .34}, {.18 + m, .335}, {.38 + m * .6, .22}, {.47 + m * .3, .02}, {.44, .30}, {.25, .50}, {m * .5, .56}, {-.25, .50}, {-.44, .30}}, true, .8), F(barba), .028);
    Path q; double fim = p.costas ? .30 : -.10; for (int i = 0; i < 13; i++) { double a = PI * (1.04 - 1.08 * i / 12.); q.addPath(el(.49 * std::cos(a), -.05 - .47 * std::sin(a) , .125, .125)); } for (int i = 0; i < 6; i++) q.addPath(el(-.33 + .132 * i + m * .8, -.36 + .05 * std::fabs(i - 2.5) , .12, .11)); if (p.costas) q.addPath(el(0, 0, .47, .44)); (void)fim; c.drawPath(q, S(ESP * 2)); c.drawPath(q, F(cor)); traco(c, {{-.53, -.14}, {m, -.33}, {.53, -.14}}, {.075, .085, .075}, TR); traco(c, {{-.53, -.14}, {m, -.33}, {.53, -.14}}, {.042, .052, .042}, fita); }};
}
inline void elenco_biblico() {
  auto novo = [](const char* n, const string& pele, Tecido cor, const string& faixa_, Chapeu ch, double w = .33, const string& manto = "") { HAT()[string("h_") + n] = ch; Personagem x; x.roupa = tunica(cor, faixa_, pele, manto); x.wa = w * .74; x.wb = w; x.h = 1.26; x.perna = .11; x.chapeu = string("h_") + n; x.pele = pele; x.calca = pele; EL()[n] = x; };
  novo("gideao", "#D8965C", {"#5C9CF0", "#2F6FD0", "#2456A8", "#17386E"}, "#E8B84A", lenco("#E8D8B0", "#FFF6DC", "#B83A2A", "#3A2016"), .34);
  novo("s1", "#B9733F", {"#F0705A", "#D0402E", "#A83022", "#6E1C16"}, "#E8D0A0", cachos("#17100E", "#E8B23A", "#17100E"), .35); novo("s2", "#8A5030", {"#F0A850", "#DC8428", "#B4681C", "#74400E"}, "#7A3A22", lenco("#F2E6C8", "#FFFFFF", "#2F7A9A", "#17100E"), .33);
  novo("s3", "#C88850", {"#86C060", "#569838", "#427A2A", "#28501A"}, "#8A5A2A", cachos("#3A2016", "#D8483A"), .31); novo("s4", "#D8A070", {"#58B0D0", "#2E86AC", "#22688A", "#12425A"}, "#F0D890", lenco("#C8583A", "#E88A64", "#F0D890", "#8A8078"), .36);
  novo("s5", "#A8663A", {"#B088E0", "#8054BC", "#623E98", "#3E2466"}, "#E8B84A", cachos("#241410", "#F2E6C8", "#241410"), .34); novo("s6", "#E0A878", {"#F4E8CC", "#DCC8A0", "#B8A078", "#7E6A4A"}, "#B03A2A", lenco("#3A8A7A", "#6ABCA8", "#F2E6C8"), .32);
}
// ------------------------------------------------------------ cenario
/// pedra calcaria clara
inline Tinta calcario(double, const string& cor = "#E8CFA4") { auto k = tons_de(cor); return chao4({k[0], hexa(rgb(cor) * .86f), cor, k[2]}, {.rug = .95, .cascalho = .25, .racha = .22}); }
inline void judeia(Mundo& m, int j = 0) {
  luz_viva(m, 150 + j * 25); m.chapa(-900, -900, 900, 900, 0, chao4({"#9A6A3E", "#C89258", "#E8BC80", "#FCE0AC"}, {.cascalho = .8, .racha = .45, .nevoa = {"#F0D0A8", 40, 380, .85}}));
  serra(m, "#A88A6A", 520, 60, 0, 360, 4 + j); serra(m, "#8E8A54", 210, 22, 0, 360, 12 + j); Sorte s(21 + j);
  for (int i = 0; i < 11; i++) arvore(m, {-24 + i * 4.9, 11 + (i * 7 % 5) * 2.2, 0}, 1.05 + .1 * (i % 4), i + 3 + j, {"#6E8A5A", "#8AA474", "#5A7648", "#A8BC8E"}, "#B8A48C");
  for (int i = 0; i < 9; i++) { double x = -13 + i * 3.1, y = 24 + (i * 5 % 4) * 1.6, w = 2.2 + .3 * (i % 3), h = 1.7 + .5 * (i % 3); auto t = calcario(.35, i % 2 ? "#EAD9B8" : "#DCC6A0"); m.contorna(m.caixa({w, 2.2, h}, {x, y, h / 2}, t, {.bis = .05}), 2); m.contorna(m.caixa({w + .2, 2.4, .16}, {x, y, h + .06}, t, {.bis = .03}), 2); m.caixa({.5, .05, .9}, {x + .2, y - 1.12, .45}, mat("#3A2418", {.rug = 1})); }
  vector<V3> P, G; vector<double> t, h; for (int i = 0; i < 420; i++) P.push_back({s.entre(-14, 14), s.entre(-4, 9), 0}), t.push_back(s.entre(.02, .10)); pedras(m, P, t, 3 + j, {.pal = {"#C8A078", "#E0C098", "#A88460"}});
  for (int i = 0; i < 700; i++) { double y = i % 3 ? s.entre(4.5, 10) : s.entre(-4, -1.6); G.push_back({s.entre(-14, 14), y, 0}); h.push_back(s.entre(.10, .34)); } capim(m, G, h, 7, {"#C9B656", "#A8A84A", "#8A9A44", "#E0CC78"});
}
/// lagar: tanque baixo de pedra, com muro atras
inline void lagar(Mundo& m) {
  judeia(m, 0); Sorte s(5); auto bloco = [&](V3 d, V3 p, double rz) { m.contorna(m.caixa(d, p, calcario(.8, s.um() < .5 ? "#EAD9B8" : "#D6C29C"), {.r = {s.entre(-.02, .02), s.entre(-.02, .02), rz + s.entre(-.04, .04)}, .bis = .05}), 2.6); };
  for (int f = 0; f < 2; f++) for (int i = 0; i < 6; i++) bloco({.60, .34, .30}, {-1.66 + i * .62 + .22 * f, .0, .15 + f * .30}, 0); for (int f = 0; f < 3; f++) for (int i = 0; i < 7; i++) bloco({.62, .36, .34}, {-2.1 + i * .66 + .25 * f, 2.2, .17 + f * .34}, 0); for (int l : {-1, 1}) for (int f = 0; f < 2; f++) for (int i = 0; i < 3; i++) bloco({.34, .58, .30}, {l * 1.95, .45 + i * .62, .15 + f * .3}, 0);
  trigo(m, {-7, 7, 3.0, 9}, 9000, 2); frente(m, "trigo", {{-1.75, -1.35, .75}, {-1.45, -1.55, .62}, {-1.2, -1.75, .50}, {1.5, -1.5, .62}, {1.8, -1.3, .8}, {1.25, -1.9, .45}}); barril(m, {2.55, 1.3, 0}, nullptr, 1.05);
}
inline void tenda_(Mundo& m, V3 p, double s, const string& cor) { auto t = mtex("lona", {1.2, 1.2}, {.alt = "lona", .fb = .3, .rug = .9, .tinta = cor, .mul = 1.3}); m.contorna(m.prisma({{-1.5 * s, 0}, {1.5 * s, 0}, {0, 1.9 * s}}, 2.6 * s, p, t), 2.6); m.prisma({{-.42 * s, 0}, {.42 * s, 0}, {0, 1.25 * s}}, .02, p + V3(0, -1.32 * s, 0), mat("#4A2A1C", {.rug = 1})); m.cil(.05, 2.2 * s, p + V3(0, -1.3 * s, 1.1 * s), mat("#7A4E2C", {.rug = .9}), {.n = 10}); }
inline void arraial(Mundo& m) { judeia(m, 2); const char* K[5] = {"#E8D0A0", "#C86A4A", "#D8B878", "#8AA0A8", "#E0C090"}; for (int i = 0; i < 7; i++) tenda_(m, {-8.4 + i * 2.8, 9.4 + (i % 2) * 2.4, 0}, 1.0 + .12 * (i % 3), K[i % 5]); frente(m, "seco", {{-1.5, -1.9, .4}, {1.7, -1.8, .45}, {2.1, -1.5, .5}}); }
