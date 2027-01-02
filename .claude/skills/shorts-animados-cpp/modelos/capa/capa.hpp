// capa.hpp : padrao TRAVADO das capas do Mentireal (aprovado em 26/12/2026). Muda so: frase, heroi, monte, lugar e chapeu do trio
#pragma once
const V3 CAPA_CAM{0, -4.35, 1.90}, CAPA_ALVO{0, 2.15, 3.82}; const double CAPA_TOPO = 2.72;
inline void linha_capa(Quadro& Q, const string& t, double y, double larg, double alt, const string& cor) {   // letra alta, contorno grosso, inclinada
  Q.pinta([&](Canvas& c) { const Fonte& f = fonte_legenda(); double s = 200, w = f.largura(t, s), kx = larg / w, ky = alt / (s * .72); Path p = f.texto(t, -w / 2, s * .36, s).com({kx, 0, 0, ky, 0, 0}); c.translate(540, y - 30); c.rotate(-4.5); Paint k = S(60, "#1E1626", .5); k.borrao = 16; c.save(); c.translate(0, 20); c.drawPath(p, k); c.restore(); for (double d : {14., 7., 0.}) { c.save(); c.translate(0, d); c.drawPath(p, S(46, "#1E1626")); c.restore(); } c.drawPath(p, F(cor)); });
}
inline void frase(Quadro& Q, const string& a, double la, const string& b, double lb) { linha_capa(Q, a, 235, la, 165, "#FFF8EA"); linha_capa(Q, b, 448, lb, 150, "#FFD23E"); }
inline void trio(const string& hat) {   // azul chora, verde panico, roxo furioso: sempre os mesmos, so muda o chapeu
  auto P = [](const char* n) { return Personagem(personagem(n)); }; const vector<vector<string>> K = {{"#6C8CF0", "#2F56C8", "#23429A", "#16285E"}, {"#5CC8B4", "#1F8E7E", "#176C60", "#0C423A"}, {"#B48CF0", "#7A48C0", "#5C3494", "#381E5E"}};
  for (int i = 0; i < 3; i++) EL()[fmt("cand%d", i + 1)] = P("juiz2").veste(terno(K[size_t(i)])).usa(hat).comBigode("#3E343A", 1.0, "guidao");
}
inline const vector<Ator>& os_tres() { static const vector<Ator> T = [] { vector<Ator> L; const char* E_[3] = {"chorando", "panico", "furioso"}; for (int i = 0; i < 3; i++) L.push_back(atua(fmt("cand%d", i + 1), V3(-1.20 + i * 1.20, i == 1 ? -.36 : -.18, .14), {{-40, E_[i]}}, -40, 70, Op().U(.67).chao(.14).sem(1 + i * 3))); return L; }(); return T; }
inline Clipe capa_(function<void(Mundo&)> mundo, function<void(Quadro&, int)> cena, const string& luz) {
  Clipe B; B.nome = "A"; B.q0 = 0; B.q1 = 1; B.cam = {{0, CAPA_CAM, CAPA_ALVO, 1080}, {30, CAPA_CAM + V3(.01, 0, 0), CAPA_ALVO, 1080}}; B.fo = {{0, 5.}}; B.ab = [](double) { return .12; }; B.sol = luz_lugar(luz); B.tons = tons_lugar(luz); B.mundo = mundo; B.cena = cena; return B;
}
inline void monte_capa(Mundo& m, V3 p, double R, double H, int n, int sem, vector<string> cor) {
  Sorte r(sem); int g_ = int(cor.size()); vector<vector<V3>> V(g_); vector<vector<Face>> Fa(g_); for (int i = 0; i < n; i++) { int e_ = i % g_; auto& W = V[e_]; double a = r.entre(0, 2 * PI), u = std::sqrt(r.entre(0, 1)), z = H * std::pow(1 - u, .8) + r.entre(0, .05), g = r.entre(0, 2 * PI), i1 = r.entre(-.6, .6), i2 = r.entre(-.6, .6), w = .19, h = .13; V3 c(R * u * std::cos(a), R * u * std::sin(a) * .7, z), e(std::cos(g) * w, std::sin(g) * w, i1 * w), f(-std::sin(g) * h, std::cos(g) * h, i2 * h); int b = int(W.size()); for (V3 x : {c - e - f, c + e - f, c + e + f, c - e + f}) W.push_back(x + p); Fa[e_].push_back({b, b + 1, b + 2, b + 3}); }
  for (int k = 0; k < g_; k++) m.malha(V[k], Fa[k], mat(cor[k], {.rug = .9, .emi = .20, .cor_emi = "#FFE9BC"}));
}
