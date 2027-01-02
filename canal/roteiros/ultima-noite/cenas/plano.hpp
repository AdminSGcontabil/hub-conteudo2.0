#pragma once
#include "noite.hpp"
typedef vector<VivEm> VE; typedef vector<Ator> VA; typedef function<void(Quadro&, int)> Cena;
inline Op o_(int s) { return Op().U(.62).sem(s).h(1.1).Lp(.92); }
inline Op senta(int s) { return o_(s).pes("sentado"); }
inline G mao(double ex, double ey, double dx, double dy) { return G().E(ex, ey).D(dx, dy); }
inline G solto() { return mao(-.42, .85, .42, .85); }
inline void elenco_extra() {
  auto novo = [](const char* n, const char* de, const char* ch, const string& pele, Tecido t, const string& cinto) { Personagem x = EL()[de]; x.roupa = tunica(t, cinto, pele); x.chapeu = EL()[ch].chapeu; x.pele = pele; x.calca = pele; EL()[n] = x; };
  novo("s7", "s2", "pedro", "#A86E42", {"#F0C070", "#D09038", "#A06A24", "#5E3C12"}, "#6A3A24"); novo("s8", "s4", "joao", "#C48C5A", {"#A8D0A0", "#6A9E62", "#4A7444", "#284226"}, "#E8D8A8"); novo("s9", "s5", "s2", "#8A5634", {"#D8B8E8", "#9E74BC", "#74508E", "#402850"}, "#E8C060");
}
typedef shared_ptr<VA> PV;
inline PV mk(std::initializer_list<Ator> L) { return std::make_shared<VA>(L); }
inline Ator at(const char* n, Caminho p, VE f, int a, int b, Op o, Gestos g, double f0 = 1, double f1 = 0) { return vivo(n, p, f, a, b, o, g, f0, f1); }
// ------------------------------------------------------------ a mesa com os treze
struct Ov { VE f; Gestos g; double f0 = 1, f1 = 0; NaMao fr; };
struct Lug { const char* n; double x, y; };
const Lug MESA[13] = {{"s7", -2.60, 3.85}, {"s1", -1.74, 3.85}, {"s8", -0.88, 3.85}, {"joao", -0.02, 3.85}, {"s9", 0.84, 3.85}, {"s3", 1.70, 3.85}, {"s6", -3.03, 3.32}, {"s4", -2.17, 3.32}, {"pedro", -1.31, 3.32}, {"jesus", -0.45, 3.32}, {"s2", 0.41, 3.32}, {"judas", 1.27, 3.32}, {"s5", 2.13, 3.32}};
/// caras: rosto dos figurantes, com dois revezando. ov: quem tem papel proprio. fora: quem nao aparece
inline PV mesa13(int a, int b, V3 olha, VE c1, VE c2, map<string, Ov> ov = {}, const string& fora = "") {
  auto A = std::make_shared<VA>(); int s = 1; for (auto& t : MESA) { s++; if (fora.find("|" + string(t.n) + "|") != string::npos) continue; bool perto = t.y < 3.6; V3 p(t.x, t.y, perto ? -.25 : .08); G k = G().r(limita(para(p, olha), -62., 62.)).fr(2); switch (s % 4) { case 0: k.E(-.40, .50).D(.40, .50); break; case 1: k.E(-.42, .85).D(.10, .25); break; case 2: k.E(-.30, .45).D(.42, .55); break; default: k.E(-.20, .35).D(.42, .85); }
    Op o = o_(s); Gestos g{{a, k}}; VE f = s % 3 ? c1 : c2; double f0 = 1, f1 = 0; auto i = ov.find(t.n); if (i != ov.end()) { if (!i->second.f.empty()) f = i->second.f; for (auto& x : i->second.g) { if (x.first <= a) g[a].junta(x.second); else g[x.first] = x.second; } f0 = i->second.f0; f1 = i->second.f1; if (i->second.fr) o.frente(i->second.fr); } A->push_back(vivo(t.n, p, f, a, b, o, g, f0, f1)); } return A;
}
inline void T_(Quadro& Q, int q, int a, int b, const string& s, V2 p = {960, 125}, double t = 170, const string& c = "#FFD23E") { titulo(Q, q, a, b, s, p, t, c); }
const V2 DIR{1470, 260}, ESQ{450, 260};
// ------------------------------------------------------------ lugares
struct Lugar_ { function<void(Mundo&)> m; Tons t; V3 sol; };
inline Lugar_ SALA(bool mesa = true) { return {[=](Mundo& m) { sala(m, {.mesa = mesa, .banco = false, .bacia = false, .lm = 5.9, .xm = -.45, .pratos = 7}); }, ceia_(), {.30, .78, -.55}}; }
inline Lugar_ BOSQUE(OpN o = {}, bool tochas = false) { return {[=](Mundo& m) { bosque(m, o); }, tochas ? tochas_() : bosque_(), LUAB}; }
inline Lugar_ PATIO() { return {[](Mundo& m) { patio_noite(m); }, patio_(), {-.45, .55, -.62}}; }
inline Lugar_ PRAIA() { return {[](Mundo& m) { praia(m); }, praia_(), SOLP}; }
inline Lugar_ RUA() { return {[](Mundo& m) { vila(m, "noite"); for (int i = 0; i < 3; i++) m.luz({i % 2 ? 2.0 : -2.0, 2.0 + 4.2 * i, 2.4}, 34, "#FFB45C", .3); m.luz({0, -2, 3}, 18, "#B8C8FF", .5); }, noite_(), {.55, -.25, -.70}}; }
inline Lugar_ CEDROM() { return {[](Mundo& m) { rio(m, "noite"); m.luz({-1, -1, 3}, 34, "#C8D4FF", .5); m.luz({2, 1, 2.6}, 22, "#FFC890", .4); }, noite_(), {.35, .45, -.70}}; }
// ------------------------------------------------------------ tomada: comeca em q; camera olha alvo, a d metros, pelo lado az (graus), dz acima. Vai de 0 a 1 ate o corte
struct Tomada { int q; Lugar_ l; Cena c; V3 a0; double d0, az0, z0; V3 a1; double d1, az1, z1; double f = 1080; vector<Tranco> tr = {}; };
inline V3 cam_(V3 a, double d, double az, double dz) { return a + V3(d * std::sin(rad(az)), -d * std::cos(rad(az)), dz); }
inline vector<Tomada>& TOM() { static vector<Tomada> t; return t; }
inline string nome_(size_t i) { return fmt("t%03d", int(i) + 1); }
/// todo elenco de p em q; x: o que se desenha depois
inline Cena D_(PV p, Cena x = nullptr) { return [=](Quadro& Q, int q) { pinta(Q, q, *p); if (x) x(Q, q); }; }
/// aproxima devagar de a
inline void perto(int q, Lugar_ l, Cena c, V3 a, double d, double az = 0, double dz = .05, double f = 1080, vector<Tranco> tr = {}) { double s = TOM().size() % 2 ? 1 : -1; TOM().push_back({q, l, c, a, d * 1.10, az - 4 * s, dz + .06, a, d * .90, az + 4 * s, dz, f, tr}); }
/// passeia para o lado
inline void passeia(int q, Lugar_ l, Cena c, V3 a0, V3 a1, double d, double az = 0, double dz = .3, double f = 1080, vector<Tranco> tr = {}) { TOM().push_back({q, l, c, a0, d * 1.04, az, dz, a1, d * .96, az, dz, f, tr}); }
/// abre: se afasta
inline void abre(int q, Lugar_ l, Cena c, V3 a, double d0, double d1, double az = 0, double dz = .3, double f = 1080) { TOM().push_back({q, l, c, a, d0, az, dz, a, d1, az * .6, dz * 1.15, f, {}}); }
inline int fim_(size_t i) { return i + 1 < TOM().size() ? TOM()[i + 1].q : NQ_FILME; }
#include "atos.hpp"
inline vector<Clipe> cenas() {
  TOM().clear(); ato1(); ato2(); ato3(); ato4(); ato5(); ato6(); ato7(); ato8(); vector<Clipe> C; auto& L = TOM(); for (size_t i = 1; i < L.size(); i++) if (L[i].q < L[i - 1].q + 15) erro(fmt("tomada fora de ordem ou curta demais: %d", L[i].q)); for (size_t i = 0; i < L.size(); i++) { auto& t = L[i]; int a = t.q, b = fim_(i); double u = .60; V3 p0 = cam_(t.a0, t.d0, t.az0, t.z0), p1 = cam_(t.a1, t.d1, t.az1, t.z1), am = t.a0 + (t.a1 - t.a0) * u, pm = cam_(am, t.d0 + (t.d1 - t.d0) * u, t.az0 + (t.az1 - t.az0) * u, t.z0 + (t.z1 - t.z0) * u);
    Clipe k = clipe_vivo(nome_(i), max(0, a - 9), min(NQ_FILME, b + 9), {{double(a - 8), p0, t.a0, t.f}, {(a + b) / 2., pm, am, t.f}, {double(b + 8), p1, t.a1, t.f}}, t.l.m, t.c, t.tr, 4.0, 3.4); k.sol = t.l.sol; k.tons = t.l.t; C.push_back(k); } return C;
}
inline vector<Emenda> trocas(const vector<Clipe>& C) { vector<Emenda> E; for (size_t i = 0; i + 1 < C.size(); i++) E.push_back({C[i].nome, C[i + 1].nome, double(TOM()[i + 1].q), 1, 0, "corte"}); return E; }
