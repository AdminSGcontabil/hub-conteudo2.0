#pragma once
#include "personagens.hpp"
const int NQ = 6;
#include "capa.hpp"
inline vector<Clipe> cenas() { return {capa_([](Mundo& m) { cena_praca(m, 0); monte_capa(m, {0, 2.5, 0}, 3.3, CAPA_TOPO + .15, 13000, 5, {"#FFFDF4", "#F4E8CC", "#FFF8E4"}); int t = 0; for (double x : {.95, 1.75, 2.5}) for (int s : {-1, 1}) papel(m, {s * x, 2.45 + x * .12, CAPA_TOPO + .15 - (x - .6) * 1.02}, s * -.10, t++, -1e9, 0, 1.55); }, [](Quadro& Q, int q) {
  static const Ator j = atua("juan", V3(0, 1.75, CAPA_TOPO + .10), {{-40, "malandro"}}, -40, 70, Op().sem(3).chao(CAPA_TOPO + .10).U(1.25));
  pinta(Q, q, j, os_tres()); frase(Q, "27 ESPIÕES", 900, "NENHUM EXISTIA", 950); }, "praca")}; }
inline vector<Emenda> trocas() { return {}; }
