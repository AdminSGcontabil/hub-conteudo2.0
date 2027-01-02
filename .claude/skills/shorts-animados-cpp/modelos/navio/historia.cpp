// Mentireal: modelo navio (teste 6 aprovado), linguagem de acao (primeira pessoa, explosao com destrocos, luz e agua realistas). Violet Jessop no Britannic, 1916
#include "historia.hpp"
#include "plano.hpp"
#include "som.hpp"
Historia historia() { elenco_v(); return {.nq = NQ, .clipes = cenas(), .emendas = trocas(), .som = audio::som}; }
