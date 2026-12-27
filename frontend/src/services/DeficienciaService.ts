import { http } from "../api/http";
import { rotas, type ParamsDeficienciaIndex } from "../api/rotas";
import type PaginacaoResposta from "../types/PaginacaoResposta";
import type DeficienciaListagem from "../types/entidades/deficiencia/DeficienciaListagem";
import type DeficienciaCadastro from "../types/entidades/deficiencia/DeficienciaCadastro";
import type DeficienciaDetalhe from "../types/entidades/deficiencia/DeficienciaDetalhe";
import type Opcao from "../types/Opcao";

export function listarDeficiencias(params?: ParamsDeficienciaIndex, signal?: AbortSignal) {
    return http.get<PaginacaoResposta<DeficienciaListagem>>(
        rotas.deficiencia.index,
        params,
        signal
    );
}

export function criarDeficiencia(dados: DeficienciaCadastro) {
    return http.post<unknown>(rotas.deficiencia.store, dados);
}

export function listarOpcoesDeficiencias() {
    return http.get<Opcao[]>(rotas.deficiencia.opcoes);
}

export function buscarDeficiencia(id: string) {
    return http.get<DeficienciaDetalhe>(rotas.deficiencia.show(id));
}

export function atualizarDeficiencia(id: string, dados: DeficienciaCadastro) {
    return http.put<unknown>(rotas.deficiencia.update(id), dados);
}

export function excluirDeficiencia(id: number) {
    return http.delete<void>(rotas.deficiencia.destroy(id));
}