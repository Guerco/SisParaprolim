import { http } from "../api/http";
import { rotas, type ParamsTipoDeficienciaIndex } from "../api/rotas";
import type PaginacaoResposta from "../types/PaginacaoResposta";
import type TipoDeficienciaListagem from "../types/entidades/tipoDeficiencia/TipoDeficienciaListagem";
import type TipoDeficienciaCadastro from "../types/entidades/tipoDeficiencia/TipoDeficienciaCadastro";
import type Opcao from "../types/Opcao";

export function listarTiposDeficiencias(params?: ParamsTipoDeficienciaIndex) {
    return http.get<PaginacaoResposta<TipoDeficienciaListagem>>(
        rotas.tipoDeficiencia.index,
        params,
    );
}

export function criarTipoDeficiencia(dados: TipoDeficienciaCadastro) {
    return http.post<unknown>(rotas.tipoDeficiencia.store, dados);
}

export function listarOpcoesTiposDeficiencia() {
    return http.get<Opcao[]>(rotas.tipoDeficiencia.opcoes);
}