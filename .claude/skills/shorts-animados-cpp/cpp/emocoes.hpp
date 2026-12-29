// emocoes.hpp : humores do Mentireal. Cada emocao mexe em olho, pupila, palpebra, sobrancelha, nariz, boca, cabeca, bracos e corpo, e pode ter efeito vivo (lagrima, coracao, vapor...).
//   static const Ator a = atua("conferido", {{0, {0, 0}}}, {{0, "desconfiado"}, {40, "chocado"}, {80, "gargalhada"}}, 0, 120, Op().U(.62));
//   gesto a mais entra por ultimo e manda no da emocao: atua(nome, caminho, emocoes, q0, q1, op, {{40, G().D(.7, -.6)}})
//   em bicho ou so o rosto: emo("apaixonado") devolve a Cara, sem o efeito
#pragma once
#include "historia.hpp"
struct Emocao { Cara c; G corpo; vector<string> fx; string camera = "cumplice", familia; };
inline const map<string, Emocao>& EMOCOES() {
  static const map<string, Emocao> M = [] {
    map<string, Emocao> m; string fam; auto C = [](const char* n) { return Cara(n); };
    // corpo: mao E (fora, altura), mao D, tomba (inc), frente (fr), cabeca (cab), agacha (ag)
    auto B = [](double ex, double ey, double dx, double dy, double inc = 0, double fr = 0, double cab = 0, double ag = 0) { return G().E(-ex, ey).D(dx, dy).inc(inc).fr(fr).cab(cab).ag(ag); };
    auto e = [&](const char* n, Cara c, G g, vector<string> fx, const char* cam) { m[n] = {c, g, fx, cam, fam}; };
    fam = "alegria";
    e("alegre", C("feliz"), B(.55, .10, .55, .10, 0, -3, 3), {"corado"}, "aproxima");
    e("gargalhada", C("feliz").b("aberta").bk(1.45).s(-.05, -8), B(.24, .42, .30, .38, 0, 14, -8, .12), {"lagrima_riso", "ri"}, "gira");
    e("empolgado", C("uau").pu(.044), B(.62, -.62, .62, -.62, 0, -6), {"brilhos", "pulsa"}, "gigante");
    e("orgulhoso", C("orgulho"), B(.36, .55, .36, .55, 0, -9, 4), {"nariz"}, "gigante");
    e("aliviado", Cara("orgulho").b("aberta").bk(.75).s(-.02, -12), B(.42, .92, .16, .28, 0, 5, 5, .05), {"suor"}, "afasta");
    e("brincalhao", C("feliz").o("feliz", "ponto").b("sorriso").bk(1.25), B(.50, -.10, .50, -.10, 5, 0, 10), {"lingua"}, "aproxima");
    e("grato", C("sorri").o("dorme").s(-.03, -12), B(.10, .30, .12, .28, 0, 10, 4), {"corado"}, "cumplice");
    e("calmo", C("calmo"), B(.42, .92, .42, .92), {}, "orbita");
    fam = "amor";
    e("apaixonado", C("sorri").b("dentes").s(-.05, -14), B(.14, .26, .16, .24, 4, 0, 12), {"olhos_coracao", "coracoes", "corado"}, "orbita");
    e("encantado", C("uau").b("aberta").pu(.050).s(-.055, -12), B(.20, .12, .22, .10, 0, 4, 8), {"brilho_olho", "corado", "brilhos"}, "aproxima");
    e("carinhoso", C("sorri").o("feliz").b("sorriso"), B(.45, .40, .20, .30, 3, 3, 12), {"corado", "coracoes"}, "cumplice");
    e("timido", C("sorri").g(-1.6, .9).s(-.01, -18).bk(.75), B(.08, .62, .08, .60, 3, 7, 11), {"corado", "nariz"}, "cumplice");
    e("saudade", C("triste").b("sorriso").bk(.75).g(.7, -.9), B(.42, .92, .14, .28, 0, 0, 9), {"lagrima"}, "afasta");
    fam = "tristeza";
    e("triste", C("triste").g(0, .6), B(.38, .98, .38, .98, 0, 12, 5), {}, "pequeno");
    e("chorando", C("triste").o("cerrado").b("onda").s(-.01, -26), B(.30, .06, .30, .06, 0, 14, 0, .08), {"choro", "nariz_vermelho", "soluca"}, "aproxima");
    e("desesperado", C("medo").b("grito").bk(1.25).s(-.04, -26), B(.50, -.50, .50, -.50, 0, 9, -5, .1), {"choro", "treme"}, "mergulho");
    e("decepcionado", C("cansado").b("triste").g(0, .9), B(.36, .99, .36, .99, 0, 15, -9), {"ruga"}, "afasta");
    e("culpado", C("triste").b("onda").bk(.8).g(1.5, .7), B(.40, .95, .46, -.42, 3, 8, -8), {"suor", "nariz"}, "pequeno");
    e("pidao", C("uau").b("triste").bk(.8).pu(.060).s(-.03, -26), B(.07, .24, .07, .24, 0, 6, 9), {"brilho_olho", "nariz"}, "pequeno");
    fam = "raiva";
    e("irritado", C("bravo").b("linha"), B(.40, .45, .40, .45, 0, 4), {"nariz"}, "aproxima");
    e("bravo", C("bravo").b("grade").bk(.9), B(.44, .35, .44, .35, 0, 9), {"veia", "nariz_bufa"}, "aproxima");
    e("furioso", C("furia").b("grito").bk(1.35), B(.62, -.30, .62, -.30, 0, 12), {"rubro", "vapor", "veia", "treme"}, "gigante");
    e("indignado", C("grita").b("grito").bk(.95).pu(.030), B(.72, .02, .72, .02, -3, -7), {"nariz"}, "afasta");
    e("ciumento", C("bravo").g(1.7, 0), B(.20, .42, .20, .40, -3, 0, -4), {"nariz_bufa"}, "orbita");
    fam = "medo";
    e("preocupado", C("medo").b("linha").pu(.028), B(.40, .92, .18, .06, 0, 5, 3), {"ruga", "suor"}, "aproxima");
    e("nervoso", C("medo").b("grade").bk(.85).s(-.03, -14), B(.14, .10, .14, .10, 0, 5, 0, .05), {"suor", "suor2", "treme"}, "cumplice");
    e("com_medo", C("medo"), B(.20, .02, .20, .02, -5, -6, -5, .16), {"testa_azul", "treme"}, "pequeno");
    e("panico", C("susto").b("grito").bk(1.5).pu(.014).s(-.07, -20), B(.44, -.52, .44, -.52, 0, -7, 0, .05), {"testa_azul", "suor", "treme"}, "vertigem");
    fam = "surpresa";
    e("surpreso", C("susto"), B(.50, -.14, .50, -.14, 0, -8), {"exclama"}, "aproxima");
    e("chocado", C("susto").b("grito").bk(1.5).pu(.013), B(.42, .95, .42, .95, 0, -12), {"exclama", "testa_azul"}, "vertigem");
    e("maravilhado", C("uau").b("o").bk(.95), B(.50, .20, .50, .20, 0, -7, 3), {"brilhos", "brilho_olho"}, "revela");
    fam = "nojo e desprezo";
    e("nojo", C("triste").o("meio", "cerrado").b("onda").s(.03, 14, .01, 20), B(.52, -.02, .34, .20, -7, -6, -10), {"verde", "nariz_franzido", "lingua"}, "afasta");
    e("desprezo", C("duvida").b("cantoe").g(-1.4, .5), B(.30, .46, .30, .46, -2, -7, -7), {"nariz_franzido"}, "gigante");
    e("ironico", C("esperto").b("canto").bk(1.25).o("meio", "lido"), B(.42, .92, .56, .06, 4, -3, -8), {}, "cumplice");
    fam = "pensamento";
    e("confuso", C("confuso").b("onda").bk(.8), B(.42, .92, .42, -.46, 3, 0, 13), {"interroga"}, "orbita");
    e("desconfiado", C("duvida").o("lido", "meio").g(1.5, 0), B(.30, .46, .16, .06, 0, 5, -6), {"nariz"}, "aproxima");
    e("pensativo", C("duvida").o("ponto").g(1.6, -1.8).b("linha").bk(.8), B(.26, .46, .15, .07, 0, 0, 7), {"reticencias"}, "orbita");
    e("curioso", C("uau").b("bico").pu(.044).s(-.06, -4, -.02, 2), B(.36, .80, .34, .70, 5, 13, 12), {}, "aproxima");
    e("teve_ideia", C("uau").b("dentes"), B(.42, .92, .48, -.74, 0, -5), {"lampada"}, "aproxima");
    e("determinado", C("foco").b("linha").bk(1.1), B(.44, .30, .26, -.02, 0, 7), {"nariz_bufa"}, "gigante");
    e("malandro", C("esperto").b("dentese").g(1.2, 0), B(.12, .30, .12, .28, 0, 8, -6), {"nariz"}, "cumplice");
    fam = "corpo";
    e("cansado", C("cansado").g(0, .8), B(.34, 1.0, .34, 1.0, 0, 15, 5, .10), {"olheira", "suor"}, "pequeno");
    e("com_sono", C("cansado").o("sono").b("aberta").bk(.9).s(-.03, -12), B(.36, .98, .20, .04, 0, 8, 9), {"zzz", "cochila", "olheira"}, "cumplice");
    e("entediado", C("cansado").b("linha").s(.02, 0).g(1.0, -.6), B(.40, .94, .22, .06, 4, 6, 14), {"olheira"}, "afasta");
    e("com_dor", C("triste").o("xis").b("grade").s(.03, 20), B(.26, .40, .26, -.42, -4, 12, 7, .12), {"lagrima_riso", "nariz_franzido", "treme"}, "tranco");
    e("tonto", C("confuso").b("onda").pu(.001), B(.55, .30, .55, .30, 6, 0, 9), {"espiral", "estrelas", "balanca"}, "gira");
    e("com_frio", C("medo").b("grade").pu(.024), B(.10, .30, .10, .28, 0, 8, 0, .12), {"frio", "nariz_vermelho", "treme"}, "pequeno");
    e("envergonhado", C("medo").o("cerrado").b("onda").bk(.8), B(.30, .02, .30, .02, 0, 8, -5, .05), {"corado", "suor", "nariz"}, "afasta");
    return m;
  }(); return M;
}
inline const Emocao& emocao(const string& n) { auto i = EMOCOES().find(n); if (i == EMOCOES().end()) { string s; for (auto& k : EMOCOES()) s += " " + k.first; erro("nao existe a emocao \"" + n + "\". Tem:" + s); } return i->second; }
inline Cara emo(const string& n) { return emocao(n).c; }
// ------------------------------------------------------------------ efeitos vivos, no sistema da cabeca (raio .49, olhos em y .035, boca em y .205)
inline Path coracao(double x, double y, double s) { Path p; p.moveTo(x, y + s * .92).cubicTo(x - s * 1.25, y + s * .15, x - s * 1.02, y - s * .88, x - s * .42, y - s * .80).cubicTo(x - s * .16, y - s * .76, x, y - s * .52, x, y - s * .30).cubicTo(x, y - s * .52, x + s * .16, y - s * .76, x + s * .42, y - s * .80).cubicTo(x + s * 1.02, y - s * .88, x + s * 1.25, y + s * .15, x, y + s * .92).close(); return p; }
inline Path gota(double x, double y, double s) { Path p; p.moveTo(x, y - s * 1.35).cubicTo(x + s * .25, y - s * .70, x + s * .82, y - s * .20, x + s * .82, y + s * .22).cubicTo(x + s * .82, y + s * 1.18, x - s * .82, y + s * 1.18, x - s * .82, y + s * .22).cubicTo(x - s * .82, y - s * .20, x - s * .25, y - s * .70, x, y - s * 1.35).close(); return p; }
inline Path estrelinha(double x, double y, double s, int n = 4, double k = .34, double g = 0) { Linha L; for (int i = 0; i < 2 * n; i++) { double a = PI * i / n - PI / 2 + g, r = i % 2 ? s * k : s; L.push_back({x + r * std::cos(a), y + r * std::sin(a)}); } return pol(L); }
inline void fx_emocao(Canvas& c, const Emocao& E, const Pose& p, double q, double t) {   // t = quadros desde que a emocao entrou
  if (p.costas || p.semrosto) return; const string T = "#2E2028", AG = "#5CC8F8"; double m = p.vira, n = p.sobe, ent = suav(t / 6), an = p.cara.o == "anel" || p.cara.o == "meio" ? .262 : .285, sx = an * (1 - .55 * std::fabs(m)) / 2; c.save(); c.rotate(p.ang);
  auto agua = [&](double x, double y, double s) { cheio(c, gota(x, y, s), F(AG), s * .34, "#1C5E92"); c.drawPath(el(x - s * .28, y + s * .28, s * .18, s * .26), F("#FFFFFF", .9)); };
  auto letra = [&](const string& s, double x, double y, double tm, const string& cor, double g = 0, double al = 1) { double w = fonte_legenda().largura(s, 100); c.save(); c.translate(x, y); c.rotate(g); c.scale(tm / 100); Path l = fonte_legenda().texto(s, -w / 2, 36, 100); c.drawPath(l, S(20, "#3A2B33", al)); c.drawPath(l, F(cor, al)); c.restore(); };
  for (const string& f : E.fx) {
    if (f == "corado") for (double s : {-1., 1.}) c.drawPath(el(m + s * .275, .150 + n, .072, .042), F("#FF7A90", .55 * ent));
    else if (f == "olhos_coracao") for (double s : {-1., 1.}) { double k = .098 * (1 + .12 * std::sin(q * .55)) * ent; c.drawPath(el(m + s * sx, .035 + n, .058 * ent, .075 * ent), F("#FBF7F5")); cheio(c, coracao(m + s * sx, .030 + n, k), F("#F0284A"), .020, T); c.drawPath(el(m + s * sx - k * .40, .030 + n - k * .38, k * .17, k * .13), F("#FFFFFF", .9)); }
    else if (f == "coracoes") for (int i = 0; i < 4; i++) { double u = resto(q / 46. + i * .25, 1.), x = (i % 2 ? 1 : -1) * (.50 + .10 * i * .5) + .06 * std::sin(q * .12 + i * 2), k = .075 + .03 * (i % 3), al = min(1., 4 * (1 - u)) * min(1., u * 6) * ent; c.save(); c.translate(x, -.05 - .95 * u); c.rotate(12 * std::sin(q * .1 + i)); Path h = coracao(0, 0, k); c.drawPath(h, S(.034, T, al)); c.drawPath(h, F("#F0284A", al)); c.restore(); }
    else if (f == "brilho_olho") for (double s : {-1., 1.}) { double r = p.cara.pu; c.drawPath(el(m + s * sx + p.cara.g.x * .045 - r * .32, .035 + n + p.cara.g.y * .045 - r * .36, r * .42, r * .42), F("#FFFFFF")); c.drawPath(el(m + s * sx + p.cara.g.x * .045 + r * .34, .035 + n + p.cara.g.y * .045 + r * .34, r * .20, r * .20), F("#FFFFFF")); }
    else if (f == "brilhos") for (int i = 0; i < 4; i++) { double a = rad(-150 + 40 * i), k = .085 * (.5 + .5 * std::sin(q * .28 + i * 1.7)) * ent; if (k > .012) cheio(c, estrelinha(.74 * std::cos(a), .72 * std::sin(a), k, 4, .30), F("#FFD23E"), .020, T); }
    else if (f == "lagrima_riso") for (double s : {-1., 1.}) agua(m + s * (sx + .125), .045 + n + .012 * std::sin(q * .8), .036 * ent);
    else if (f == "lagrima") { double u = resto(t / 44., 1.); agua(m - sx - .02, .10 + n + .28 * u * u, .034 * min(1., u * 6) * min(1., (1 - u) * 6)); }
    else if (f == "choro") { for (double s : {-1., 1.}) { double x = m + s * (sx + .02); Linha L{{x, .055 + n}, {x + s * .045, .16 + n}, {x + s * .070, .34 + n * .5}}; traco(c, L, {.050, .075, .055}, "#1C5E92"); traco(c, L, {.026, .050, .032}, AG); for (int i = 0; i < 2; i++) { double u = resto(q / 16. + i * .5 + (s > 0 ? .25 : 0), 1.); agua(s * (.42 + .30 * u), .10 + .9 * u * u - .32 * u, .034 * min(1., (1 - u) * 4)); } } }
    else if (f == "suor") { double u = resto(t / 50., 1.); agua(.40, -.10 + .30 * u, .050 * ent * min(1., (1 - u) * 5)); }
    else if (f == "suor2") { double u = resto(t / 38. + .5, 1.); agua(-.41, -.06 + .30 * u, .042 * ent * min(1., (1 - u) * 5)); }
    else if (f == "nariz") c.drawPath(cur({{m * 1.2 - .012, .088 + n}, {m * 1.2 + .020, .122 + n}, {m * 1.2 - .010, .130 + n}}), S(.019, T));
    else if (f == "nariz_franzido") { double x = m * 1.2, y = .100 + n; c.drawPath(cur({{x - .038, y + .024}, {x - .012, y + .036}, {x + .012, y + .036}, {x + .038, y + .024}}), S(.018, T)); for (double s : {-1., 1.}) c.drawLine(x + s * .012, y - .022, x + s * .040, y - .006, S(.013, T)); }
    else if (f == "nariz_bufa") { double k = 1 + .22 * std::sin(q * .35); for (double s : {-1., 1.}) c.drawPath(el(m * 1.2 + s * .026, .118 + n, .015 * k, .011 * k), F(T)); }
    else if (f == "nariz_vermelho") { c.drawPath(el(m * 1.2, .110 + n, .050, .040), F("#F2506A", .75 * ent)); c.drawPath(el(m * 1.2 - .014, .098 + n, .013, .010), F("#FFFFFF", .7)); }
    else if (f == "lingua") { double x = m * 1.12 + .012, y = .232 + n * .8, h = .072 + .010 * std::sin(q * .5); Path l; l.moveTo(x - .044, y).lineTo(x + .044, y).cubicTo(x + .050, y + h * 1.25, x - .050, y + h * 1.25, x - .044, y).close(); cheio(c, l, F("#F0607A"), .018, T); c.drawLine(x, y + .008, x, y + h * .60, S(.011, "#A8304A")); }
    else if (f == "veia") { double k = (1 + .14 * std::sin(q * .7)) * ent; c.save(); c.translate(.36, -.20); c.scale(k); for (int i = 0; i < 4; i++) { c.save(); c.rotate(90 * i + 12); c.drawPath(cur({{.022, -.078}, {.026, -.026}, {.078, -.022}}), S(.036, T)); c.drawPath(cur({{.022, -.078}, {.026, -.026}, {.078, -.022}}), S(.020, "#E8322E")); c.restore(); } c.restore(); }
    else if (f == "rubro") { c.save(); c.clipPath(contorno(p)); for (int i = 0; i < 9; i++) c.drawRect(-.6, -.14 + .055 * i, .6, .6, F("#FF4A3C", 0.050 * ent)); c.restore(); }
    else if (f == "verde") { c.save(); c.clipPath(contorno(p)); for (int i = 0; i < 9; i++) c.drawRect(-.6, -.14 + .055 * i, .6, .6, F("#7CC84A", 0.057 * ent)); c.restore(); }
    else if (f == "testa_azul") { c.save(); c.clipPath(contorno(p)); for (int i = 0; i < 6; i++) c.drawRect(-.6, -.6, .6, -.16 + .045 * i, F("#5A78E0", .075 * ent)); for (int i = 0; i < 4; i++) { double x = .10 + i * .055 + m; c.drawLine(x, -.24, x, -.16 + .018 * (i % 2), S(.012, "#3C50A0", .7 * ent)); } c.restore(); }
    else if (f == "vapor") for (double s : {-1., 1.}) for (int i = 0; i < 3; i++) { double u = resto(q / 20. + i / 3., 1.), al = min(1., 3 * (1 - u)) * ent; Path b = el(s * (.54 + .42 * u), -.02 - .22 * u, .055 + .075 * u, .050 + .062 * u); c.drawPath(b, F("#FFFFFF", al)); c.drawPath(b, S(.020, T, al)); }
    else if (f == "exclama" && t < 34) { double k = t < 4 ? 1 + 1.2 * std::pow(1 - t / 4, 2) : 1; letra("!", .58, -.52, .52 * k, "#E8322E", 14, min(1., (34 - t) / 5)); }
    else if (f == "interroga") letra("?", .60, -.48 + .03 * std::sin(q * .15), .46 * ent, "#FFD23E", 12 + 8 * std::sin(q * .12));
    else if (f == "reticencias") for (int i = 0; i < 3; i++) { double k = limita(resto(t / 14., 4.) - i, 0., 1.); if (k > 0) cheio(c, el(.46 + .15 * i, -.50 - .06 * i, .048 * k, .048 * k), F("#FFFFFF"), .022, T); }
    else if (f == "lampada") { double k = t < 5 ? suav(t / 5) * 1.15 : 1; c.save(); c.translate(0, -.98); c.scale(k); for (int i = 0; i < 7; i++) { double a = rad(-180 + 30 * i), r = .27 + .02 * std::sin(q * .4 + i); c.drawLine(r * std::cos(a), r * std::sin(a) - .02, (r + .09) * std::cos(a), (r + .09) * std::sin(a) - .02, S(.032, "#FFD23E")); } cheio(c, ret(-.065, .13, .065, .23, .025), F("#A8A2AC"), .024, T); cheio(c, cur({{-.075, .14}, {-.165, .02}, {-.13, -.14}, {0, -.20}, {.13, -.14}, {.165, .02}, {.075, .14}}, true, 1), F("#FFE169"), .028, T); c.drawPath(el(-.06, -.07, .035, .05), F("#FFFFFF", .9)); c.restore(); }
    else if (f == "zzz") for (int i = 0; i < 3; i++) { double u = resto(q / 60. + i / 3., 1.); letra("Z", .42 + .34 * u + .04 * std::sin(u * 9), -.36 - .72 * u, .15 + .16 * u, "#8AB8FF", 10, min(1., 4 * (1 - u)) * min(1., u * 6)); }
    else if (f == "espiral") for (double s : {-1., 1.}) { Linha L; for (int i = 0; i <= 30; i++) { double a = i * .46 + q * .22 * s, r = .004 + i * .0026; L.push_back({m + s * sx + r * std::cos(a * s), .035 + n + r * std::sin(a * s)}); } c.drawPath(cur(L), S(.017, T)); }
    else if (f == "estrelas") for (int i = 0; i < 4; i++) { double a = q * .11 + i * PI / 2; cheio(c, estrelinha(.52 * std::cos(a), -.56 + .12 * std::sin(a), .085 + .02 * std::sin(a), 5, .45, q * .06), F("#FFD23E"), .022, T); }
    else if (f == "olheira") for (double s : {-1., 1.}) c.drawPath(cur({{m + s * sx - .055, .100 + n}, {m + s * sx, .120 + n}, {m + s * sx + .055, .100 + n}}), S(.013, "#8A6E8E", .85));
    else if (f == "ruga") for (int i = 0; i < 2; i++) c.drawPath(cur({{m - .060 + .012 * i, -.205 - .034 * i + n}, {m, -.222 - .034 * i + n}, {m + .060 - .012 * i, -.205 - .034 * i + n}}), S(.012, "#7A6474", .85));
    else if (f == "frio") { c.save(); c.clipPath(contorno(p)); for (int i = 0; i < 9; i++) c.drawRect(-.6, -.14 + .055 * i, .6, .6, F("#6AB4F4", 0.057 * ent)); c.restore(); for (double s : {-1., 1.}) for (int i = 0; i < 2; i++) { double x = s * (.60 + .10 * i); Linha L; for (int k = 0; k < 5; k++) L.push_back({x + .026 * (k % 2 ? 1 : -1), -.16 + .10 * k + .03 * i}); traco(c, L, {.010, .022, .022, .022, .010}, "#3C78C8"); } }
  }
  c.restore();
}
/// jeito vivo do corpo: ri, treme, soluca, cochila, balanca
inline void vida_emocao(Pose& p, const Emocao& E, double q, double t) {
  double k = suav(t / 5); for (const string& f : E.fx) { if (f == "ri") { p.ang += 3.5 * std::sin(q * .95) * k; p.cara.bk *= 1 + .16 * std::sin(q * .95); } else if (f == "treme") { p.ang += 1.8 * std::sin(q * 2.7) * k; p.cara.bx += .006 * std::sin(q * 3.1); } else if (f == "soluca") { double u = resto(t / 24., 1.); p.ang -= 5 * std::exp(-u * 7) * std::sin(u * 22); } else if (f == "cochila") p.ang += 9 * std::pow(.5 - .5 * std::cos(q * .075), 3); else if (f == "balanca") p.ang += 9 * std::sin(q * .16) * k; else if (f == "pulsa") p.cara.bk *= 1 + .08 * std::sin(q * .5); }
}
struct EmoEm { double q; string e; template <class A> EmoEm(A q_, const char* e_) : q(double(q_)), e(e_) {} };
inline Pose& ultima_() { static thread_local Pose p; return p; }   // uma por fio, sempre inicializada
inline Ator atua(const string& nome, Caminho P, const vector<EmoEm>& L, double q0, double q1, Op o = {}, const Gestos& mais = {}) {
  vector<CaraEm> C; Gestos K; for (auto& x : L) { const Emocao& E = emocao(x.e); C.push_back({x.q, E.c}); K[x.q].junta(E.corpo); if (K[x.q].ramp_ <= 0) K[x.q].ramp(E.familia == "surpresa" || E.familia == "medo" ? 3 : 6); } for (auto& g : mais) { K[g.first].junta(g.second); if (g.second.ramp_ > 0) K[g.first].ramp_ = g.second.ramp_; }
  auto qual = [L](double q) { const EmoEm* r = &L[0]; for (auto& x : L) if (q >= x.q) r = &x; return *r; }; auto ex = o.extra_; auto fr = o.frente_;
  o.extra([=](Pose& p, double q) { EmoEm e = qual(q); vida_emocao(p, emocao(e.e), q, q - e.q); if (ex) ex(p, q); ultima_() = p; });
  o.frente([=](Canvas& c, const EmCena& s) { EmoEm e = qual(s.q); fx_emocao(c, emocao(e.e), ultima_(), s.q, max(0., s.q - e.q)); if (fr) fr(c, s); });
  return Ator(nome, P, K, C, q0, q1, o);
}
