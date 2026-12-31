import { http } from "../api/http";
import { rotas } from "../api/rotas";
import type { Usuario } from "../auth/sessao";

interface RespostaLogin {
    message: string;
    user: Usuario;
    token: string;
}

export function login(dados: { user: string; password: string }) {
    return http.post<RespostaLogin>(rotas.auth.login, dados, { publico: true });
}

export function logout() {
    return http.post<{ message: string }>(rotas.auth.logout);
}