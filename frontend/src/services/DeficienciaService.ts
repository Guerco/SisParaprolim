import { http } from "../api/http";
import { rotas, type ParamsDeficienciaIndex } from "../api/rotas";
import type PaginacaoResposta from "../types/PaginacaoResposta";
import type DeficienciaListagem from "../types/entidades/deficiencia/DeficienciaListagem";
import type DeficienciaCadastro from "../types/entidades/deficiencia/DeficienciaCadastro";
import type Opcao from "../types/Opcao";

export function listarDeficiencias(params?: ParamsDeficienciaIndex) {
    return http.get<PaginacaoResposta<DeficienciaListagem>>(
        rotas.deficiencia.index,
        params,
    );
}

export function criarDeficiencia(dados: DeficienciaCadastro) {
    return http.post<unknown>(rotas.deficiencia.store, dados);
}

export function listarOpcoesDeficiencias() {
    return http.get<Opcao[]>(rotas.deficiencia.opcoes);
}