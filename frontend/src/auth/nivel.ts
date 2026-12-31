import type { Perfil } from './sessao';

// maior número = mais poder; quem tem um nível pode tudo dos abaixo
const NIVEL: Record<Perfil, number> = {
    professor: 1,
    cadastro: 2,
    admin: 3,
};

export function perfilAtinge(perfil: Perfil | undefined, minimo: Perfil) {
    return !!perfil && NIVEL[perfil] >= NIVEL[minimo]; // perfil desconhecido: false
}