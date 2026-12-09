import { http } from "../api/http";
import { rotas, type ParamsCepIndex } from "../api/rotas";
import type PaginacaoResposta from "../types/PaginacaoResposta";
import type CepCadastro from "../types/entidades/cep/CepCadastro";
import type CepListagem from "../types/entidades/cep/CepListagem";
import type CepBusca from "../types/entidades/cep/CepBusca";

export function listarCeps(params?: ParamsCepIndex) {
    return http.get<PaginacaoResposta<CepListagem>>(
        rotas.cep.index,
        params,
    );
}

export function criarCep(dados: CepCadastro) {
    return http.post<CepListagem>(rotas.cep.store, dados);
}

export function buscarCep(cep: string) {
    return http.get<CepBusca>(rotas.cep.buscar(cep));
}