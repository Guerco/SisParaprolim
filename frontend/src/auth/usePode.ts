import { useSessao } from './useSessao';
import { perfilAtinge } from './nivel';
import type { Perfil } from './sessao';

export function usePode() {
    const perfil = useSessao()?.usuario.role;
    return (minimo: Perfil) => perfilAtinge(perfil, minimo);
}