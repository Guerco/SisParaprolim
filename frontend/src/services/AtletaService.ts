import { http } from "../api/http";
import { rotas, type ParamsAtletaIndex } from "../api/rotas";
import type PaginacaoResposta from "../types/PaginacaoResposta";
import type AtletaListagem from "../types/entidades/atleta/AtletaListagem";
import type AtletaCadastro from "../types/entidades/atleta/AtletaCadastro";
import type AtletaDetalhe from "../types/entidades/atleta/AtletaDetalhe";
import type AtletaImportResultado from "../types/entidades/atleta/AtletaImportResultado";

export function listarAtletas(params?: ParamsAtletaIndex, signal?: AbortSignal) {
    return http.get<PaginacaoResposta<AtletaListagem>>(
        rotas.atleta.index,
        params,
        signal,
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

export function buscarAtleta(id: string) {
    return http.get<AtletaDetalhe>(rotas.atleta.show(id));
}

export function atualizarAtleta(id: string, dados: AtletaCadastro) {
    return http.put<unknown>(rotas.atleta.update(id), dados);
}

export function excluirAtleta(id: number) {
    return http.delete<void>(rotas.atleta.destroy(id));
}

export function importarAtletas(arquivo: File) {
    const form = new FormData();
    form.append("arquivo", arquivo);
    return http.postMultipart<AtletaImportResultado>(rotas.atleta.importar, form);
}