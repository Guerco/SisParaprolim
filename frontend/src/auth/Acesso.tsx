import type { ReactNode } from 'react';
import { usePode } from './usePode';
import type { Perfil } from './sessao';

export default function Acesso({ pode, children }: { pode: Perfil; children: ReactNode }) {
    const podeNivel = usePode();
    return podeNivel(pode) ? <>{children}</> : null;
}