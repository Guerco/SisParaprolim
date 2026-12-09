import { http } from "../api/http";
import { rotas, type ParamsAtletaIndex } from "../api/rotas";
import type PaginacaoResposta from "../types/PaginacaoResposta";
import type AtletaListagem from "../types/entidades/atleta/AtletaListagem";
import type AtletaCadastro from "../types/entidades/atleta/AtletaCadastro";

export function listarAtletas(params?: ParamsAtletaIndex) {
    return http.get<PaginacaoResposta<AtletaListagem>>(
        rotas.atleta.index,
        params,
    );
}

export async function listarTodosAtletas(params?: ParamsAtletaIndex) {
    const { page, por_pag, ...resto } = params || {};
    return http.get<PaginacaoResposta<AtletaListagem>>(rotas.atleta.index, {
        ...resto,
        paginacao: false
    });
}

export function criarAtleta(dados: AtletaCadastro) {
    console.log(dados)
    return http.post<unknown>(rotas.atleta.store, dados);
}