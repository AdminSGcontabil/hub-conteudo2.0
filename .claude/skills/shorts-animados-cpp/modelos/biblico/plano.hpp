#pragma once
#include "biblico.hpp"
const int NQ = 250;
inline Op og(int s) { return Op().U(.62).sem(s).h(1.22).Lp(.92); }
inline void c_a(Quadro& Q, int q) {
  static const Ator g = vivo("gideao", V3(-.05, .62, 0), {{-20, "ouve"}, {12, "pavor"}, {26, "desconfia"}, {44, "maroto"}}, -20, 90, og(3).olhar({{-20, V3(-4, -4, 1.2)}, {8, V3(4, -5, 1.3)}, {30, V3(-3, -5, 1.0)}, {42, nullptr}}), {{-20, G().ag(1.0).fr(14).E(-.42, -.05).D(.42, -.05)}, {8, G().ag(.62).fr(4).cab(-6).ramp(5)}, {16, G().ag(1.0).fr(16).cab(4).ramp(4)}, {40, G().ag(.25).fr(0).E(-.42, .05).D(.62, -.62).cab(-4).ramp(5)}, {47, G().D(.70, -.46).ramp(3)}, {53, G().D(.60, -.66).ramp(3)}});
  pinta(Q, q, g); exclama(Q, q, {.62, .5, 1.95}, 13, "!", "#FFD23E", 2.0, 20);
}
inline const vector<V3>& tropa() { static const vector<V3> P = [] { vector<V3> p; Sorte s(9); for (int f = 0; f < 5; f++) for (int i = 0; i < 9 + f; i++) p.push_back({(i - (8 + f) / 2.) * .92 + s.entre(-.14, .14) + .3 * (f % 2), 2.1 + f * .95 + s.entre(-.15, .15), 0}); return p; }(); return P; }
inline void c_b(Quadro& Q, int q) {
  static const auto T = turma(*Q.P, {"s1", "s2", "s3", "s4", "s5", "s6"}, tropa(), 62, 160, {{62, {"sorri", "orgulho", "feliz"}}, {96, {"grita", "feliz", "uau"}}}, Tu().sem(4).U(.60).apaga(.12).centro({0, -6}).festa(94, 158));
  static const Ator g = vivo("gideao", V3(-.15, .35, 0), {{60, "maroto"}, {88, "folgado"}}, 60, 160, og(3), {{60, G().r(-14).E(-.42, .5).D(.40, .5)}, {90, G().r(6).D(.86, -.34).E(-.34, .12).cab(-5).ramp(5)}}); pinta(Q, q, T, g);
  titulo(Q, q, 95, 146, "32.000", V2{540, 430}, 200, "#FFD23E");
}
inline void c_c(Quadro& Q, int q) {
  static const auto T = turma(*Q.P, {"s4", "s1", "s6", "s3", "s2", "s5"}, tropa(), 140, 206, {{140, {"feliz", "sorri"}}, {165, {"confuso", "duvida", "susto"}}}, Tu().sem(8).U(.60).apaga(.2).centro({0, -6}));
  static const Ator g = vivo("gideao", V3(-.10, .35, 0), {{138, "folgado"}, {158, "ouve"}, {176, "pavor"}}, 138, 210, og(3).olhar({{138, nullptr}, {155, V3(.8, -2, 6)}}), {{138, G().r(4).D(.40, .4).E(-.40, .4)}, {156, G().cab(-7).E(-.36, .1).D(.36, .1).ramp(6)}, {178, G().fr(-10).E(-.58, -.35).D(.58, -.35).ramp(3)}}); pinta(Q, q, T, g);
  double u = fx_(q, 152, 162); Visto v = Q.proj(q, V3(.2, .2, 2.5)); Q.brilho(v.p.x + 120, 60, 1150, "#FFF0B8", .5 * u); titulo(Q, q, 176, 199, "MUITO?!", V2{540, 400}, 170, "#FFFFFF");
}
inline void c_d(Quadro& Q, int q) {
  static const vector<V3> P{{-1.5, 2.6, 0}, {-.75, 3.4, 0}, {.95, 2.5, 0}, {1.7, 3.3, 0}, {.3, 4.0, 0}}; static const auto T = turma(*Q.P, {"s3", "s5", "s2", "s6", "s1"}, P, 190, 260, {{190, {"susto", "medo"}}, {226, {"duvida", "triste"}}}, Tu().sem(3).U(.60).apaga(.08).centro({0, -6}));
  static const Ator g = vivo("gideao", V3(-.12, .35, 0), {{188, "pavor"}, {222, "engole"}, {238, "implora"}}, 188, 262, og(3).olhar({{188, V3(-3, 5, 1)}, {206, V3(4, 5, 1)}, {222, nullptr}}), {{188, G().r(-30).E(-.5, .1).D(.5, .1)}, {206, G().r(28).ramp(5)}, {222, G().r(0).E(-.62, -.05).D(.62, -.05).cab(6).ramp(4)}}); pinta(Q, q, T, g);
  for (int i = 0; i < 3; i++) poeira(Q, q, V3(-1.4 + i * 1.3, 2.2, .05), .7, 194 + i * 5, 6, Po().vida(26).vz(.5).alfa(.6).seed(i).cor({"#A86A40", "#E0A468", "#FFE0A8"})); titulo(Q, q, 221, 251, "300", V2{540, 430}, 260, "#FF5A3C");
}
inline vector<Clipe> cenas() {
  vector<Clipe> C;
  C.push_back(clipe_vivo("A", 0, 72, {{-12, {-1.9, -3.6, .50}, {-.4, .5, .75}, 980, -5}, {8, {-1.35, -2.8, .72}, {-.1, .6, .95}, 980, -3}, {24, {-.9, -2.3, .95}, {0, .6, 1.00}, 980, 0}, {38, {.55, -1.75, 1.05}, {-.02, .6, 1.12}, 980, 3}, {54, {.72, -1.45, 1.22}, {-.03, .6, 1.30}, 1000, 2}, {84, {.60, -1.30, 1.28}, {-.03, .6, 1.34}, 1010, 0}}, lagar, c_a, {{12, .012, 5}}, 4.5, 3));
  C.push_back(clipe_vivo("B", 72, 148, {{60, {.62, -1.35, 1.25}, {-.10, .35, 1.42}, 960, 3}, {82, {.45, -1.65, 1.30}, {-.10, .35, 1.42}, 940, 1}, {97, {-.50, -2.75, 2.05}, {.05, 2.0, 1.20}, 900, -3}, {120, {-.85, -3.15, 2.45}, {.05, 2.4, 1.10}, 900, -2}, {160, {-1.15, -3.5, 2.75}, {.05, 2.6, 1.05}, 890, 0}}, arraial, c_b, {{97, .010, 6}}, 4));
  C.push_back(clipe_vivo("C", 148, 200, {{138, {.95, -2.5, .62}, {-.05, .35, 1.45}, 940, -5}, {158, {.60, -2.1, .60}, {-.08, .35, 1.55}, 940, -2}, {174, {.45, -1.9, .72}, {-.08, .35, 1.50}, 940, 0}, {182, {.12, -1.10, 1.35}, {-.10, .35, 1.46}, 960, 4}, {212, {.05, -.95, 1.38}, {-.10, .35, 1.46}, 980, 5}}, arraial, c_c, {{178, .014, 6}}, 3.6));
  C.push_back(clipe_vivo("D", 200, 250, {{190, {-.7, -1.7, 1.2}, {-.10, .35, 1.42}, 900, -3}, {208, {-.4, -2.3, 1.35}, {0, .8, 1.35}, 900, -1}, {221, {.45, -2.75, 1.65}, {.05, 1.2, 1.18}, 900, 3}, {262, {.75, -3.2, 1.9}, {.05, 1.4, 1.10}, 900, 1}}, arraial, c_d, {{221, .012, 6}}, 3.8));
  return C;
}
inline vector<Emenda> trocas() { return {{"A", "B", 72, 1, 0, "corte"}, {"B", "C", 148, 1, 0, "corte"}, {"C", "D", 200, 1, 0, "corte"}}; }
