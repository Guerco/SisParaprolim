import { http } from "../api/http";
import { rotas, type ParamsModalidadeIndex } from "../api/rotas";
import type PaginacaoResposta from "../types/PaginacaoResposta";
import type ModalidadeListagem from "../types/entidades/modalidade/ModalidadeListagem";
import type ModalidadeCadastro from "../types/entidades/modalidade/ModalidadeCadastro";
import type ModalidadeDetalhe from "../types/entidades/modalidade/ModalidadeDetalhe";
import type Opcao from "../types/Opcao";

export function listarModalidades(params?: ParamsModalidadeIndex, signal?: AbortSignal) {
    return http.get<PaginacaoResposta<ModalidadeListagem>>(
        rotas.modalidade.index,
        params,
        signal
    );
}

export function criarModalidade(dados: ModalidadeCadastro) {
    return http.post<ModalidadeListagem>(rotas.modalidade.store, dados);
}

export function listarOpcoesModalidades() {
    return http.get<Opcao[]>(rotas.modalidade.opcoes);
}

export function buscarModalidade(id: string) {
    return http.get<ModalidadeDetalhe>(rotas.modalidade.show(id));
}

export function atualizarModalidade(id: string, dados: ModalidadeCadastro) {
    return http.put<unknown>(rotas.modalidade.update(id), dados);
}

export function excluirModalidade(id: number) {
    return http.delete<void>(rotas.modalidade.destroy(id));
}