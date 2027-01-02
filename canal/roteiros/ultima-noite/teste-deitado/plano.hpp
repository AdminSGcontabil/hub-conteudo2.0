#pragma once
#include "ceia.hpp"
typedef vector<VivEm> VE; typedef vector<Ator> VA;
inline Op o_(int s) { return Op().U(.62).sem(s).h(1.1).Lp(.92); }
inline G mao(double ex, double ey, double dx, double dy) { return G().E(ex, ey).D(dx, dy); }
inline G solto() { return mao(-.42, .85, .42, .85); }
inline void elenco_extra() {
  auto novo = [](const char* n, const char* de, const char* ch, const string& pele, Tecido t, const string& cinto) { Personagem x = EL()[de]; x.roupa = tunica(t, cinto, pele); x.chapeu = EL()[ch].chapeu; x.pele = pele; x.calca = pele; EL()[n] = x; };
  novo("s7", "s2", "pedro", "#A86E42", {"#F0C070", "#D09038", "#A06A24", "#5E3C12"}, "#6A3A24");
  novo("s8", "s4", "joao", "#C48C5A", {"#A8D0A0", "#6A9E62", "#4A7444", "#284226"}, "#E8D8A8");
  novo("s9", "s5", "s2", "#8A5634", {"#D8B8E8", "#9E74BC", "#74508E", "#402850"}, "#E8C060");
}
/// os treze: sete na frente, seis atras. fora = quem nao aparece
struct Lug { const char* n; double x, y; };
inline VA treze(int a, int b, V3 olha, const char* r1, const char* r2, const string& fora = "") {
  VA A; int s = 1; for (Lug t : {Lug{"s7", -2.60, 3.85}, Lug{"s1", -1.74, 3.85}, Lug{"s8", -0.88, 3.85}, Lug{"joao", -0.02, 3.85}, Lug{"s9", 0.84, 3.85}, Lug{"s3", 1.70, 3.85}, Lug{"s6", -3.03, 3.32}, Lug{"s4", -2.17, 3.32}, Lug{"pedro", -1.31, 3.32}, Lug{"jesus", -0.45, 3.32}, Lug{"s2", 0.41, 3.32}, Lug{"judas", 1.27, 3.32}, Lug{"s5", 2.13, 3.32}}) {
    s++; if (fora.find("|" + string(t.n) + "|") != string::npos) continue; bool fr = t.y < 3.6; V3 p(t.x, t.y, fr ? -.25 : .08); G k = G().r(para(p, olha)).fr(2);
    switch (s % 4) { case 0: k.E(-.40, .50).D(.40, .50); break; case 1: k.E(-.42, .85).D(.10, .25); break; case 2: k.E(-.30, .45).D(.42, .55); break; default: k.E(-.20, .35).D(.42, .85); }
    A.push_back(vivo(t.n, p, VE{{a, s % 3 ? r1 : r2}}, a, b, o_(s), {{a, k}})); } return A; }
const int CORTES[] = {110, 196, 282, 378, 462};
inline void c_A(Quadro& Q, int q) { static const VA g = treze(0, 118, {-.5, 1.6, 0}, "folgado", "sereno"); pinta(Q, q, g); }
inline void c_B(Quadro& Q, int q) { static const Ator u = vivo("judas", V3(1.27, 3.32, -.25), VE{{102, "sereno"}, {130, "desconfia"}}, 102, 204, o_(7), {{102, G().r(-14).E(-.40, .50).D(.40, .50)}, {132, G().r(12).D(.14, .55).cab(-3).ramp(8)}}); static const VA g = treze(102, 204, {-.5, 2.6, 0}, "folgado", "sereno", "|judas|"); pinta(Q, q, g, u); titulo(Q, q, 142, 188, "30 MOEDAS", V2{1480, 250}, 150, "#FFD23E"); }
inline void c_C(Quadro& Q, int q) { static const Ator j = vivo("jesus", V3(-.45, 3.32, -.25), VE{{188, "serio"}, {250, "triste"}}, 188, 290, o_(2), {{188, mao(-.40, .50, .40, .50)}, {214, G().D(.34, .20).cab(3).ramp(8)}, {250, G().D(.40, .50).cab(5).ramp(9)}}, 205, 262); static const VA g = treze(188, 290, {-.5, 2.9, 0}, "ouve", "ouve", "|jesus|"); pinta(Q, q, g, j); titulo(Q, q, 240, 274, "TRAIR", V2{960, 125}, 190, "#FFD23E"); }
inline void c_D(Quadro& Q, int q) { static const VA g = treze(274, 386, {-.5, 2.2, 0}, "pavor", "engole", "|jesus|"); static const Ator j = vivo("jesus", V3(-.45, 3.32, -.25), VE{{274, "triste"}}, 274, 386, o_(2), {{274, mao(-.40, .50, .40, .50)}, {330, G().r(14).cab(4).ramp(10)}}); pinta(Q, q, g, j); titulo(Q, q, 322, 372, "SOU EU?", V2{960, 125}, 180, "#FFFFFF"); }
inline void c_E(Quadro& Q, int q) { static const Ator j = vivo("jesus", V3(-.62, 1.15, 0), VE{{370, "sereno"}}, 370, 470, o_(2).frente(pao_mao(1, -1e9, 420)), {{370, G().r(40).E(-.42, .8).D(.20, .32)}, {394, G().D(.74, .22).fr(8).ramp(8)}, {428, G().D(.44, .7).fr(0).ramp(9)}}), u = vivo("judas", V3(.52, 1.20, 0), VE{{370, "ouve"}, {416, "engole"}}, 370, 470, o_(7).frente([](Canvas& c, const EmCena& s) { bolsa_()(c, s); if (s.q >= 420) pao_mao(-1)(c, s); }), {{370, G().r(-36).E(-.42, .8).D(.42, .8)}, {404, G().E(-.60, .24).ramp(8)}, {434, G().E(-.30, .30).ramp(8)}}); static const VA g = treze(370, 470, {0, 1, 0}, "ouve", "desconfia", "|jesus|judas|"); pinta(Q, q, g, u, j); }
inline void c_F(Quadro& Q, int q) { static const Ator u = vivo("judas", linha3_({{454, V3(2.15, 3.4, 0)}, {539, V3(2.42, 9.0, 0)}}), VE{{454, "serio"}}, 454, 539, o_(7), {{454, G().r(178)}}); static const VA g = treze(454, 539, {2.2, 4, 0}, "ouve", "desconfia", "|judas|s3|s5|"); pinta(Q, q, g, u); }
inline Clipe cl(const string& n, int a, int b, vector<Chave> cam, function<void(Mundo&)> w, function<void(Quadro&, int)> c, vector<Tranco> tr = {}) { Clipe k = clipe_vivo(n, max(0, a), min(NQ, b), cam, w, c, tr, 4.0, 3.4); k.sol = {.30, .78, -.55}; k.tons = ceia_(); return k; }
inline vector<Clipe> cenas() {
  vector<Clipe> C; int i = 0; auto P = [&](const char* n, V3 p0, V3 a0, V3 p1, V3 a1, double f, OpS o, function<void(Quadro&, int)> c, vector<Tranco> tr = {}, double giro = 0) { int N = int(sizeof(CORTES) / sizeof(int)), a = i ? CORTES[i - 1] : 0, b = i < N ? CORTES[i] : NQ; i++; V3 pm = p0 + (p1 - p0) * .62, am = a0 + (a1 - a0) * .62; C.push_back(cl(n, a, b, {{a - 8, p0, a0, f, giro}, {(a + b) / 2, pm, am, f, 0}, {b + 8, p1, a1, f, -giro * .3}}, [o](Mundo& m) { sala(m, o); }, c, tr)); };
  OpS sm{.banco = false, .bacia = false, .lm = 5.9, .xm = -.45, .pratos = 7};
  P("A", {-1.0, -2.2, 2.3}, {-.45, 3.2, .95}, {-.45, -1.2, 1.95}, {-.45, 3.2, 1.0}, 1180, sm, c_A, {}, 2);
  P("B", {1.0, .45, 1.25}, {1.55, 3.3, 1.22}, {1.35, .95, 1.25}, {1.70, 3.3, 1.26}, 1120, sm, c_B, {{142, .012, 6}});
  P("C", {-.9, .05, 1.25}, {-.40, 3.34, 1.40}, {-.45, .75, 1.32}, {-.42, 3.34, 1.45}, 1080, sm, c_C, {{240, .014, 7}});
  P("D", {-2.0, -.35, 1.55}, {-1.0, 3.4, 1.28}, {.6, -.35, 1.55}, {-.1, 3.4, 1.30}, 1080, sm, c_D);
  P("E", {-.7, -2.0, 1.25}, {-.05, 1.3, 1.02}, {-.1, -1.25, 1.25}, {-.03, 1.2, 1.06}, 1060, sm, c_E);
  P("F", {2.05, .9, 1.55}, {2.05, 5.0, 1.18}, {2.25, 1.6, 1.5}, {2.20, 5.0, 1.20}, 1080, sm, c_F);
  return C;
}
inline vector<Emenda> trocas() { vector<Emenda> E; auto C = cenas(); for (size_t i = 0; i + 1 < C.size(); i++) E.push_back({C[i].nome, C[i + 1].nome, double(CORTES[i]), 1, 0, "corte"}); return E; }
