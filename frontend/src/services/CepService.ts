import { http } from "../api/http";
import { rotas, type ParamsCepIndex } from "../api/rotas";
import type PaginacaoResposta from "../types/PaginacaoResposta";
import type CepCadastro from "../types/entidades/cep/CepCadastro";
import type CepListagem from "../types/entidades/cep/CepListagem";
import type CepBusca from "../types/entidades/cep/CepBusca";
import type CepDetalhe from "../types/entidades/cep/CepDetalhe";

export function listarCeps(params?: ParamsCepIndex, signal?: AbortSignal) {
    return http.get<PaginacaoResposta<CepListagem>>(
        rotas.cep.index,
        params,
        signal,
    );
}

export function criarCep(dados: CepCadastro) {
    return http.post<CepListagem>(rotas.cep.store, dados);
}

export function buscarCep(cep: string, signal?: AbortSignal) {
    return http.get<CepBusca>(rotas.cep.buscar(cep), undefined, signal);
}

export function buscarCepId(id: string) {
    return http.get<CepDetalhe>(rotas.cep.show(id));
}

export function atualizarCep(id: string, dados: CepCadastro) {
    return http.put<unknown>(rotas.cep.update(id), dados);
}

export function excluirCep(id: number) {
    return http.delete<void>(rotas.cep.destroy(id));
}