// teste do formato deitado: a mesa (trecho de "A ultima noite de Jesus"), sem narracao
#define NQ_FILME 540
#define DEITADO
#include "historia.hpp"
#include "plano.hpp"
Historia historia() { elenco_biblico(); elenco_daniel(); elenco_templo(); elenco_betania(); elenco_ceia(); elenco_extra(); ROSTO_VIVO() = desenha_vivo; return {.nq = NQ, .clipes = cenas(), .emendas = trocas()}; }
