// A ultima noite de Jesus: video longo, deitado. Todos os tempos seguem a narracao (alinhamento.json)
#define NQ_FILME 10410
#define DEITADO
#include "historia.hpp"
#include "plano.hpp"
Historia historia() { BRILHO_CHAMA() = 1.5; elenco_biblico(); elenco_daniel(); elenco_templo(); elenco_betania(); elenco_ceia(); elenco_noite(); elenco_extra(); ROSTO_VIVO() = desenha_vivo; Historia h; h.nq = NQ_FILME; h.clipes = cenas(); h.emendas = trocas(h.clipes); if (getenv("LISTA")) { for (size_t i = 0; i < TOM().size(); i++) printf("TOMADA %s %d %d\n", h.clipes[i].nome.c_str(), TOM()[i].q, fim_(i)); } return h; }
