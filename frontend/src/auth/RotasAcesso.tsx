import { Navigate, Outlet, useLocation } from 'react-router';
import { useSessao } from './useSessao';
import type { Perfil } from './sessao';
import { perfilAtinge } from './nivel';

// Sem sessão: vai para /login, lembrando de onde veio.
export function RotaProtegida() {
    const sessao = useSessao();
    const local = useLocation();

    if (!sessao) {
        return <Navigate to="/login" replace state={{ de: local.pathname + local.search }} />;
    }
    return <Outlet />;
}

// Só para o /login: com sessão, volta para onde o usuário estava indo (ou "/").
export function RotaPublica() {
    const sessao = useSessao();
    const local = useLocation();

    if (sessao) {
        const destino = (local.state as { de?: string } | null)?.de ?? '/';
        return <Navigate to={destino} replace />;
    }
    return <Outlet />;
}

export function RotaPermitida({ pode }: { pode: Perfil }) {
    const perfil = useSessao()?.usuario.role;
    return perfilAtinge(perfil, pode) ? <Outlet /> : <Navigate to="/" replace />;
}