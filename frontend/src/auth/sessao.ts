export type Perfil = 'admin' | 'professor' | 'cadastro';

export interface Usuario {
    id: number;
    name: string;
    user: string;
    email: string;
    role: Perfil;
}

export interface Sessao {
    token: string;
    usuario: Usuario;
}

const CHAVE = 'sessao';
const ouvintes = new Set<() => void>();

function ler(): Sessao | null {
    try {
        const bruto = sessionStorage.getItem(CHAVE);
        const s = bruto ? JSON.parse(bruto) : null;
        return s?.token && s?.usuario ? s : null;
    } catch {
        return null;
    }
}

let sessao: Sessao | null = ler();

function emitir(nova: Sessao | null) {
    sessao = nova; // mesma referência até mudar, requisito do useSyncExternalStore
    try {
        if (nova) sessionStorage.setItem(CHAVE, JSON.stringify(nova));
        else sessionStorage.removeItem(CHAVE);
    } catch { /* storage indisponível: segue só em memória */ }
    ouvintes.forEach((o) => o());
}

export function entrarSessao(nova: Sessao) {
    emitir(nova);
}

export function limparSessao() {
    if (sessao) emitir(null);
}

export const obterSessao = () => sessao;
export const obterToken = () => sessao?.token ?? null;

export function assinarSessao(ouvinte: () => void) {
    ouvintes.add(ouvinte);
    return () => { ouvintes.delete(ouvinte); };
}