import { http } from "../api/http";
import { rotas, type ParamsTipoDeficienciaIndex } from "../api/rotas";
import type PaginacaoResposta from "../types/PaginacaoResposta";
import type TipoDeficienciaListagem from "../types/entidades/tipoDeficiencia/TipoDeficienciaListagem";
import type TipoDeficienciaCadastro from "../types/entidades/tipoDeficiencia/TipoDeficienciaCadastro";
import type TipoDeficienciaDetalhe from "../types/entidades/tipoDeficiencia/TipoDeficienciaDetalhe";
import type Opcao from "../types/Opcao";

export function listarTiposDeficiencias(params?: ParamsTipoDeficienciaIndex, signal?: AbortSignal) {
    return http.get<PaginacaoResposta<TipoDeficienciaListagem>>(
        rotas.tipoDeficiencia.index,
        params,
        signal
    );
}

export function criarTipoDeficiencia(dados: TipoDeficienciaCadastro) {
    return http.post<unknown>(rotas.tipoDeficiencia.store, dados);
}

export function listarOpcoesTiposDeficiencia() {
    return http.get<Opcao[]>(rotas.tipoDeficiencia.opcoes);
}

export function buscarTipoDeficiencia(id: string) {
    return http.get<TipoDeficienciaDetalhe>(rotas.tipoDeficiencia.show(id));
}

export function atualizarTipoDeficiencia(id: string, dados: TipoDeficienciaCadastro) {
    return http.put<unknown>(rotas.tipoDeficiencia.update(id), dados);
}

export function excluirTipoDeficiencia(id: number) {
    return http.delete<void>(rotas.tipoDeficiencia.destroy(id));
}