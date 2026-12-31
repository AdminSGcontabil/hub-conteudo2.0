// vivo.hpp : padrao de 27/12/2026. Rosto que muda aos poucos (palpebra, sobrancelha, olhar e boca com mola), sol baixo e tons quentes. Em historia(): ROSTO_VIVO() = desenha_vivo;
#pragma once
#include <emocoes.hpp>
#include <cameras.hpp>
struct RV { double ab = 1, lid = 0, inf = 0, gx = 0, gy = 0, y1 = 0, a1 = 0, y2 = 0, a2 = 0, mw = .065, mh = 0, mc = 0, mx = 0, dente = 0, ling = 0, br = 0, pu = 1, cab = 0; };
constexpr int NRV = 18; inline double* num(RV& r) { return &r.ab; } inline const double* num(const RV& r) { return &r.ab; }
inline const map<string, RV>& VIVAS() { static const map<string, RV> M{
  {"folgado",   {.ab = .55, .inf = .18, .gx = .5, .gy = .1, .y1 = -.004, .a1 = 5, .y2 = -.050, .a2 = -7, .mw = .080, .mc = .95, .mx = .018, .cab = -3}},
  {"sereno",    {.ab = .80, .inf = .12, .y1 = -.020, .a1 = -5, .y2 = -.020, .a2 = -5, .mw = .058, .mc = .50}},
  {"serio",     {.ab = .74, .inf = .10, .y1 = -.006, .a1 = 2, .y2 = -.006, .a2 = 2, .mw = .054, .mc = -.08}},
  {"vergonha",  {.ab = .50, .lid = -10, .inf = .16, .gy = 1.1, .y1 = -.018, .a1 = -20, .y2 = -.018, .a2 = -20, .mw = .040, .mc = -.75, .cab = 7}},
  {"triste",    {.ab = .62, .lid = -12, .inf = .14, .gy = .5, .y1 = -.030, .a1 = -24, .y2 = -.030, .a2 = -24, .mw = .050, .mc = -.95, .cab = 4}},
  {"dormindo",  {.ab = .05, .y1 = -.012, .a1 = -10, .y2 = -.012, .a2 = -10, .mw = .040, .mc = -.25, .cab = 5}},
  {"alivio",    {.ab = .78, .inf = .34, .y1 = -.040, .a1 = -12, .y2 = -.040, .a2 = -12, .mw = .092, .mh = .034, .mc = 1.15, .dente = 1}},
  {"ouve",      {.ab = .95, .gx = -1.9, .y1 = -.030, .a1 = -4, .y2 = -.045, .a2 = -6, .mw = .046, .mc = -.05, .mx = -.015, .cab = 4}},
  {"pavor",     {.ab = 1.12, .y1 = -.066, .a1 = -20, .y2 = -.060, .a2 = -18, .mw = .092, .mh = .088, .mc = -.45, .dente = 1, .ling = 1, .br = 1, .pu = .62}},
  {"exausto",   {.ab = .40, .lid = -9, .inf = .10, .gy = .9, .y1 = .002, .a1 = -17, .y2 = -.004, .a2 = -19, .mw = .056, .mh = .034, .mc = -.5, .ling = 1, .cab = 7}},
  {"implora",   {.ab = 1.06, .inf = .20, .gx = 1.1, .gy = -.8, .y1 = -.040, .a1 = -25, .y2 = -.046, .a2 = -27, .mw = .052, .mh = .016, .mc = -1.1, .pu = 1.18, .cab = 6}},
  {"desdem",    {.ab = .42, .gx = -1.4, .gy = .8, .y1 = .012, .a1 = 7, .y2 = -.034, .a2 = -3, .mw = .062, .mc = -.45, .mx = -.014, .cab = -5}},
  {"raiva",     {.ab = .66, .lid = 17, .inf = .34, .y1 = .034, .a1 = 24, .y2 = .034, .a2 = 24, .mw = .108, .mh = .070, .mc = -.35, .dente = 1, .ling = 1, .br = .55, .pu = .85}},
  {"maroto",    {.ab = .58, .lid = 6, .inf = .40, .gx = -.3, .y1 = .012, .a1 = 14, .y2 = -.052, .a2 = -6, .mw = .112, .mh = .026, .mc = 1.25, .mx = .014, .dente = 1, .cab = -5}},
  {"desconfia", {.ab = .48, .lid = 5, .inf = .28, .gx = -1.9, .gy = .3, .y1 = .018, .a1 = 11, .y2 = -.050, .a2 = -5, .mw = .054, .mc = -.5, .mx = -.018, .cab = -5}},
  {"nojo",      {.ab = .34, .lid = 9, .inf = .55, .gx = -1.4, .gy = .5, .y1 = .026, .a1 = 17, .y2 = .008, .a2 = 9, .mw = .090, .mh = .020, .mc = -1.35, .mx = .020, .dente = 1, .cab = 6}},
  {"engole",    {.ab = .90, .gx = -1.2, .gy = .4, .y1 = -.040, .a1 = -18, .y2 = -.046, .a2 = -20, .mw = .040, .mc = -.2, .br = .75, .pu = .72, .cab = -3}}}; return M; }
struct VivEm { double q; string n; template <class A> VivEm(A a, const char* s) : q(double(a)), n(s) {} };
inline RV& agora_() { static thread_local RV r; return r; }
inline double casa_(int a) { a = (a << 13) ^ a; return 1 - ((a * (a * a * 15731 + 789221) + 1376312589) & 0x7fffffff) / 1073741824.; }
inline RV vivo_em(const vector<VivEm>& K, double q, int sem, double f0, double f1) {
  static const int atraso[NRV] = {0, 0, 1, 0, 0, 1, 1, 2, 2, 3, 3, 3, 3, 3, 3, 0, 0, 2}; auto at = [](const string& n) -> const RV& { auto i = VIVAS().find(n); if (i == VIVAS().end()) erro("nao existe o rosto vivo \"" + n + "\""); return i->second; }; RV r = at(K[0].n); double* v = num(r);
  for (size_t i = 1; i < K.size(); i++) { const double* a = num(at(K[i].n)); for (int j = 0; j < NRV; j++) { double t = q - K[i].q - atraso[j]; if (t > 0) v[j] += (a[j] - v[j]) * (1 - std::exp(-t * .40) * std::cos(t * .34)); } double t = q - K[i].q; if (t >= -2 && t < 3) r.ab *= t < 1 ? .15 : .6; }
  { int p = 58 + sem * 7 % 23, u = int(q + sem * 17) % p; if (u < 4) r.ab *= u == 0 || u == 3 ? .5 : .05; } { int k = int((q + sem * 5) / 19); r.gx += .28 * casa_(k * 7 + sem); r.gy += .16 * casa_(k * 13 + sem + 3); }
  r.y1 += .003 * std::sin(q * .11 + sem); r.y2 += .003 * std::sin(q * .13 + sem + 1); r.mx += .003 * std::sin(q * .09 + sem);
  if (q >= f0 && q <= f1 && !BOCA().empty()) { double b = BOCA()[size_t(limita(q, 0., BOCA().size() - 1.))]; r.mh = .010 + .100 * b; r.mw = r.mw * (.80 + .30 * b); r.y1 -= .010 * b; r.y2 -= .010 * b; } return r;
}
inline void desenha_vivo(Canvas& c, const Personagem& ch, const Pose& p) {
  const RV& r = agora_(); const string T = "#241A22"; double m = p.vira, n = p.sobe, sep = .285 * (1 - .55 * std::fabs(m)) + .020 * r.br, ey = .035 + n;
  if (!ch.chapeu.empty() || ch.cab.size()) { c.save(); c.clipPath(contorno(p)); for (int i = 0; i < 5; i++) c.drawPath(el(m * .5 - .05, -.44 + n - .012 * i, .60, .27 - .018 * i), F("#4A3A78", ch.chapeu.empty() ? .035 : .085)); c.restore(); }   // sombra do cabelo ou da aba na testa
  for (int i = 0; i < 2; i++) { double s = i ? 1 : -1, ex = m + s * sep / 2, k = limita(1 - 1.0 * s * m, .82, 1.06); c.save(); c.translate(ex, ey); c.scale(k); double R = .066 + .034 * r.br, X = .050 + .040 * r.br, ab = limita(r.ab, 0., 1.2), top = -R * 1.05 + (1 - min(ab, 1.)) * R * 1.75, bot = R * 1.05 - r.inf * R * 1.1, tl = -s * r.lid * PI / 180;
    if (ab < .16) { Linha L{{-.072, .012}, {-.030, .012 + .020 * (1 - 2.4 * r.inf)}, {.030, .012 + .020 * (1 - 2.4 * r.inf)}, {.072, .012}}; traco(c, L, {.016, .030, .030, .016}, T); c.restore(); continue; }
    auto y_ = [&](double x) { return top + std::tan(tl) * x + .9 * x * x; }; auto z_ = [&](double x) { return bot - 1.2 * x * x * r.inf; }; Linha P; for (int j = 0; j <= 10; j++) { double x = -.14 + .028 * j; P.push_back({x, y_(x)}); } for (int j = 10; j >= 0; j--) { double x = -.14 + .028 * j; P.push_back({x, z_(x)}); }
    c.save(); c.clipPath(pol(P)); double dx = r.gx * (.020 + .012 * r.br), dy = r.gy * (.014 + .012 * r.br); if (r.br > .04) { c.drawPath(el(0, 0, X, R), F("#FFFFFF")); c.drawPath(el(0, 0, X, R), S(.022, T)); c.drawPath(el(dx * 1.3, dy * 1.3, .034 * r.pu, .042 * r.pu), F(T)); } else c.drawPath(el(dx, dy, .047 * r.pu, .064 * r.pu), F(T));
    double q = r.br > .04 ? 1.3 : 1; c.drawPath(el(dx * q - .013 * r.pu, dy * q - .020 * r.pu, .0125, .015), F("#FFFFFF", .95)); c.drawPath(el(dx * q + .014, dy * q + .020, .006, .007), F("#FFFFFF", .6)); c.restore();
    if (ab < .97 || std::fabs(r.lid) > 3) { Linha L; double w = r.br > .04 ? X : .066; for (int j = 0; j <= 6; j++) { double x = -w + 2 * w * j / 6; L.push_back({x, y_(x)}); } traco(c, L, {.014, .024, .029, .030, .029, .024, .014}, T); c.drawPath(cur({{-w * .7, y_(-w * .7) - .026}, {0, y_(0) - .034}, {w * .7, y_(w * .7) - .026}}), S(.009, "#8A7490", .7)); }
    if (r.inf > .12) { double w = .060; c.drawPath(cur({{-w, z_(-w) + .006}, {0, z_(0) + .014}, {w, z_(w) + .006}}), S(.013, "#6E5670", min(1., r.inf * 2))); } c.restore();
    sobr(c, ex + s * .006, ey - .118 - .020 * r.br + (i ? r.y2 : r.y1), s, i ? r.a2 : r.a1); }
  if (std::fabs(r.a1 + r.a2) > 26) for (double s : {-1., 1.}) c.drawPath(cur({{m + s * .020, ey - .135}, {m + s * .014, ey - .105}, {m + s * .022, ey - .080}}), S(.010, "#7A6474", .7));
  double bx = m * 1.12 + r.mx, by = .205 + n * .8 + (ch.bigCor.empty() ? 0 : .068), w = r.mw, u = r.mc; c.save(); c.translate(bx, by); c.rotate(r.mx * 260);
  if (r.mh < .012) { traco(c, {{-w, -.020 * u}, {-w * .45, .012 * u}, {w * .45, .012 * u}, {w, -.020 * u}}, {.012, .026, .026, .012}, T); }
  else { double h = r.mh; Path q; q.moveTo(-w, -.022 * u).cubicTo(-w * .5, -h * .55 + .020 * u, w * .5, -h * .55 + .020 * u, w, -.022 * u).cubicTo(w * .92, h * 1.05 + .022 * u, -w * .92, h * 1.05 + .022 * u, -w, -.022 * u); c.drawPath(q, F("#43161F")); c.save(); c.clipPath(q); if (r.dente > .3) c.drawRect(-w * .80, -h * .9 + .012 * u, w * .80, -h * .02 + .012 * u + .004, F("#FBF6F2")); if (r.ling > .3) c.drawPath(el(0, h * .92 + .012 * u, w * .55, h * .42), F("#D8566A")); c.restore(); c.drawPath(q, S(.021, T)); }
  if (u > .7) for (double s : {-1., 1.}) c.drawPath(cur({{s * (w + .020), -.045 * u}, {s * (w + .032), -.018 * u}, {s * (w + .018), .008}}), S(.011, "#6E5670", .75)); if (u < -.8) for (double s : {-1., 1.}) c.drawPath(cur({{s * (w + .010), -.006}, {s * (w + .026), .012}, {s * (w + .020), .034}}), S(.011, "#6E5670", .7));
  if (r.mh < .05) c.drawLine(-.020, .058 + r.mh, .020, .058 + r.mh, S(.009, "#A890A8", .6)); c.restore();
}
/// ator com rosto vivo. O corpo vem so dos gestos
inline Ator vivo(const string& nome, Caminho P, vector<VivEm> K, double q0, double q1, Op o, const Gestos& g, double f0 = 1, double f1 = 0) {
  int sem = int(o.sem_); auto ex = o.extra_; o.pisca(false); o.sombra(.90); o.extra([=](Pose& p, double q) { RV r = vivo_em(K, q, sem, f0, f1); agora_() = r; p.cara.o = "vivo"; p.cara.od.clear(); p.ang += r.cab + 1.2 * std::sin(q * .07 + sem); p.vira = limita(p.vira + .016 * r.gx, -.24, .24); p.sobe += .010 * r.gy; if (ex) ex(p, q); }); return atua(nome, P, {{q0, "calmo"}}, q0, q1, o, g);
}
// ------------------------------------------------------------ luz viva: sol baixo, de lado e um pouco por tras. Sombra comprida vem na direcao da lente
const V3 SOL_VIVO{.84, -.20, -.46};
inline void luz_viva(Mundo& m, double rot = 150) { m.ceu("ceu4_dia", {.amb = "#7088E0", .forca = .74, .rot = rot, .chao = "#C88850"}); m.sol(SOL_VIVO, 8.4, "#FFDEA6", .7); }
inline Tons viva_() { return {.csombra = "#2A2058", .esc = "#54448C", .luz = "#FFE2A4", .ar = {"#F4CFA0", 26, 360, .34}, .florada = .36, .vinheta = .30, .ganho = {1.04f, 1.f, .95f}}; }
/// clipe com camera que segura, arranca e assenta. mac 3.4 a 5.5 (menor = mais seco)
inline Clipe clipe_vivo(const string& n, int q0, int q1, vector<Chave> cam, function<void(Mundo&)> mundo, function<void(Quadro&, int)> cena, vector<Tranco> tr = {}, double mac = 4.5, double ab = 4) { Clipe k; k.nome = n; k.q0 = q0; k.q1 = q1; k.cam = cam; k.fo = foco(cam); k.ab = [ab](double) { return ab; }; k.sol = SOL_VIVO; k.tons = viva_(); k.mundo = mundo; k.cena = cena; k.treme = tr; k.mac = mac; k.viva = 1.5; return k; }
