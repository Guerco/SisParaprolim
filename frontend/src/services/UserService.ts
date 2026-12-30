import { http } from "../api/http";
import { rotas, type ParamsUserIndex } from "../api/rotas";
import type PaginacaoResposta from "../types/PaginacaoResposta";
import type UserListagem from "../types/entidades/user/UserListagem";

export function listarUsers(params?: ParamsUserIndex, signal?: AbortSignal) {
    return http.get<PaginacaoResposta<UserListagem>>(
        rotas.user.index,
        params,
        signal,
    );
}