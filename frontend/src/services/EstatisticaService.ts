import { http } from "../api/http";
import { rotas } from "../api/rotas";
import type EstatisticasGerais from "../types/estatisticas/EstatisticasGerais";

export function buscarEstatisticasGerais(signal?: AbortSignal) {
    return http.get<EstatisticasGerais>(rotas.estatistica.gerais, undefined, signal);
}