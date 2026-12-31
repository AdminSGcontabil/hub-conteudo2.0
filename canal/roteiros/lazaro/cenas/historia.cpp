// O amigo tava doente, e Jesus esperou dois dias (Joao 11:1-44)
#define NQ_FILME 1800
#include "historia.hpp"
#include "plano.hpp"
Historia historia() { elenco_biblico(); elenco_daniel(); elenco_templo(); elenco_betania(); ROSTO_VIVO() = desenha_vivo; return {.nq = NQ, .clipes = cenas(), .emendas = trocas()}; }
