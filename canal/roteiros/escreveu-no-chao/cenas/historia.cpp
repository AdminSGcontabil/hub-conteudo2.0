// O que Jesus escreveu no chao? (Joao 8:1-11)
#define NQ_FILME 1800
#include "historia.hpp"
#include "plano.hpp"
Historia historia() { elenco_biblico(); elenco_daniel(); elenco_templo(); ROSTO_VIVO() = desenha_vivo; return {.nq = NQ, .clipes = cenas(), .emendas = trocas()}; }
