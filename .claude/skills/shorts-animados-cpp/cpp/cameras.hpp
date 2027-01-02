// cameras.hpp : movimentos de camera do Mentireal. Os tres primeiros sao os do teste aprovado (Cacareco, bloco 1), medidos em relacao ao rosto.
//   .cam = move_camera("revela", 0, 135, {0, 2.2, 1.72})            alvo = o rosto do protagonista, em metros (pessoa de U .60 no chao: z = 1.45)
//   .cam = move_camera("orbita", 0, 90, rosto, -1, .8)              lado -1 espelha; escala .8 chega mais perto. Para uma pessoa sozinha, use .5 a .6 em revela, rasante, acompanha e sobrevoa
//   .cam = junta_cameras({move_camera("aproxima", 0, 60, A), move_camera("afasta", 60, 120, A)})
#pragma once
#include "historia.hpp"
struct Tom { double u; V3 de, olha; double lente, giro = 0; };        // u 0..1 do take; de = camera em relacao ao rosto; olha = desvio do ponto mirado
inline const map<string, vector<Tom>>& CAMERAS() {
  static const map<string, vector<Tom>> M = {
      // --- aprovados
      {"revela", {{0, {1.55, -3.25, .23}, {.45, 0, 0}, 1180}, {.19, {1.35, -3.95, .03}, {.30, 0, -.04}, 1200}, {.49, {.20, -6.10, .23}, {0, 0, .03}, 1180}, {.77, {-2.30, -7.50, 1.38}, {-.05, 0, .13}, 1180}, {1, {-3.90, -7.80, 1.98}, {-.10, .10, .18}, 1220}}},   // cola no rosto, arco e sobe: mostra onde ele esta
      {"rasante", {{0, {-2.40, -3.90, -.50}, {0, -.10, -.35}, 1100}, {.30, {-1.10, -4.10, -.10}, {0, 0, 0}, 1080}, {.66, {.35, -4.00, .20}, {-.05, 0, .10}, 1120}, {1, {.85, -3.20, .50}, {-.15, 0, .10}, 1160}}},                                               // nasce baixa, sobe e chega: numero e carimbo
      {"acompanha", {{0, {-3.20, -7.00, -.25}, {0, -.30, 0}, 1130}, {.34, {-1.70, -6.50, 0}, {-.10, -.20, .10}, 1130}, {.70, {0, -5.70, .55}, {.40, -.10, .15}, 1130}, {1, {.60, -5.60, 1.15}, {.60, 0, .15}, 1130}}},                                               // corre junto; use com .segue
      // --- novos
      {"aproxima", {{0, {.70, -4.20, .10}, {0, 0, -.18}, 1120}, {.55, {.25, -2.90, .04}, {0, 0, -.06}, 1150}, {1, {-.10, -1.95, 0}, {0, 0, 0}, 1200}}},
      {"afasta", {{0, {-.25, -2.10, 0}, {0, 0, 0}, 1180}, {.45, {.35, -3.50, .30}, {0, 0, -.12}, 1140}, {1, {1.20, -5.80, 1.10}, {0, 0, -.25}, 1100}}},
      {"cumplice", {{0, {-.75, -2.60, .02}, {.05, 0, -.10}, 1150}, {.50, {-.20, -2.40, .06}, {0, 0, -.08}, 1165}, {1, {.45, -2.25, .02}, {-.03, 0, -.06}, 1185}}},
      {"orbita", {{0, {-2.50, -2.40, .10}, {0, 0, -.15}, 1120}, {.50, {-.10, -3.40, .25}, {0, 0, -.15}, 1120}, {1, {2.40, -2.50, .45}, {0, 0, -.15}, 1120}}},
      {"gigante", {{0, {-.90, -2.90, -.62}, {0, 0, .05}, 1050}, {.50, {-.20, -2.60, -.66}, {0, 0, .10}, 1040}, {1, {.60, -2.30, -.60}, {0, 0, .12}, 1050}}},
      {"pequeno", {{0, {.80, -3.10, 1.70}, {0, 0, -.35}, 1080}, {.50, {.30, -3.30, 2.20}, {0, 0, -.38}, 1080}, {1, {-.40, -3.50, 2.80}, {0, 0, -.40}, 1080}}},
      {"mergulho", {{0, {.30, -1.60, 5.20}, {0, 0, -.30}, 1080, -14}, {.50, {.15, -2.30, 2.90}, {0, 0, -.15}, 1120, -5}, {1, {0, -2.50, .60}, {0, 0, -.02}, 1170, 0}}},
      {"vertigem", {{0, {.15, -5.20, .05}, {0, 0, -.05}, 2050}, {.50, {.08, -3.40, .03}, {0, 0, -.03}, 1380}, {1, {0, -2.05, 0}, {0, 0, 0}, 860}}},
      {"gira", {{0, {-1.30, -3.00, .10}, {0, 0, -.12}, 1120, -9}, {.50, {0, -2.80, .20}, {0, 0, -.10}, 1130, 0}, {1, {1.20, -2.70, .35}, {0, 0, -.10}, 1140, 9}}},
      {"tranco", {{0, {1.10, -3.60, .05}, {0, 0, -.12}, 1120, 4}, {.35, {.30, -2.30, .02}, {0, 0, -.05}, 1180, -3}, {1, {-.35, -2.60, .12}, {0, 0, -.08}, 1160, 2}}},
      {"sobrevoa", {{0, {-6.50, -9.00, 3.20}, {-1.50, 0, .20}, 1080}, {.50, {-1.80, -8.20, 4.20}, {0, 0, 0}, 1080}, {1, {2.20, -5.20, 1.60}, {0, 0, -.10}, 1130}}},
  }; return M;
}
inline vector<Chave> move_camera(const string& nome, double q0, double q1, V3 alvo, double lado = 1, double escala = 1) {
  auto i = CAMERAS().find(nome); if (i == CAMERAS().end()) { string s; for (auto& k : CAMERAS()) s += " " + k.first; erro("nao existe a camera \"" + nome + "\". Tem:" + s); }
  static const vector<string> LONGE{"revela", "rasante", "acompanha", "sobrevoa"}; if (std::find(LONGE.begin(), LONGE.end(), nome) == LONGE.end()) escala *= .66;   // os de emocao ficam perto: o rosto precisa ser lido no celular
  vector<Chave> K; for (auto& t : i->second) K.push_back({q0 + (q1 - q0) * t.u, alvo + V3(t.de.x * lado, t.de.y, t.de.z) * escala, alvo + V3(t.olha.x * lado, t.olha.y, t.olha.z) * escala, t.lente, t.giro * lado}); return K;
}
inline vector<Chave> junta_cameras(const vector<vector<Chave>>& L) { vector<Chave> K; for (auto& l : L) for (auto& k : l) if (K.empty() || k.q > K.back().q + 6) K.push_back(k); return K; }
/// viagem: um plano so com 2 a 4 paradas. Cada parada chega na palavra forte (q), fica ate q + fica respirando de leve e parte para a proxima.
///   .cam = viagem(q0, q1, {{q0, ROSTO, 1.9}, {120, OBJETO, .9, 35, .3, 12}, {170, ROSTO, 1.7, -20}})
///   p = ponto mirado; dist = metros ate ele; volta = graus em torno (0 = de frente, + = pela direita); alt = camera acima do ponto; fica = quadros parada
struct Parada { double q; V3 p; double dist, volta = 0, alt = .05, fica = 16, lente = 1120, giro = 0; };
inline vector<Chave> viagem(double q0, double q1, const vector<Parada>& P) {
  vector<Chave> K; for (size_t i = 0; i < P.size(); i++) { const Parada& s = P[i]; auto em = [&](double d, double v) { double a = v * PI / 180; return s.p + V3(std::sin(a) * d, -std::cos(a) * d, s.alt); }; double fim = i + 1 < P.size() ? min(s.q + s.fica, P[i + 1].q - 14) : max(q1, s.q + 8), ini = i ? s.q : min(q0, s.q); if (fim <= ini) erro("viagem: paradas perto demais. Deixe 24 quadros ou mais entre elas"); K.push_back({ini, em(s.dist, s.volta), s.p, s.lente, s.giro}); K.push_back({fim, em(s.dist * .92, s.volta + 4), s.p, s.lente, s.giro}); } return K;
}
/// foco que acompanha a viagem: use no lugar do alvo fixo
inline vector<pair<double, double>> foco(const vector<Chave>& K) { vector<pair<double, double>> F; for (auto& k : K) F.push_back({k.q, tam(k.alvo - k.pos)}); return F; }
