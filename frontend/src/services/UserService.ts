import { http } from "../api/http";
import { rotas, type ParamsUserIndex } from "../api/rotas";
import type PaginacaoResposta from "../types/PaginacaoResposta";
import type UserListagem from "../types/entidades/user/UserListagem";
import type UserCadastro from "../types/entidades/user/UserCadastro";
import type UserDetalhe from "../types/entidades/user/UserDetalhe";

export function listarUsers(params?: ParamsUserIndex, signal?: AbortSignal) {
    return http.get<PaginacaoResposta<UserListagem>>(
        rotas.user.index,
        params,
        signal,
    );
}

export function criarUser(dados: UserCadastro) {
    return http.post<unknown>(rotas.user.store, dados);
}

export function buscarUser(id: string) {
    return http.get<UserDetalhe>(rotas.user.show(id));
}

export function atualizarUser(id: string, dados: UserCadastro) {
    return http.put<unknown>(rotas.user.update(id), dados);
}

export function excluirUser(id: number) {
    return http.delete<void>(rotas.user.destroy(id));
}