import { logout } from '../services/AuthService';
import { limparSessao } from './sessao';

// O logout local nunca depende do back: se o token já expirou, sai do mesmo jeito.
export async function sair() {
    try {
        await logout();
    } catch {
        /* ignorado de propósito */
    } finally {
        limparSessao();
    }
}