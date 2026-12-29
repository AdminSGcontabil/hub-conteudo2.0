// teste 7: camera, luz e rosto novos
#include "historia.hpp"
#include "plano.hpp"
#include "som.hpp"
Historia historia() { elenco_v(); elenco_m(); ROSTO_VIVO() = desenha_vivo; return {.nq = NQ, .clipes = cenas(), .emendas = trocas(), .som = audio::som}; }
