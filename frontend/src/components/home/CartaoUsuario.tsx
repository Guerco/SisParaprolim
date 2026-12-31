import { useNavigate } from 'react-router';
import { useSessao } from '../../auth/useSessao';
import { limparSessao } from '../../auth/sessao';
import { PERFIS, primeiroNome } from '../../auth/perfis';

function dataPorExtenso() {
    const texto = new Date().toLocaleDateString('pt-BR', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
    });
    return texto.charAt(0).toUpperCase() + texto.slice(1);
}

export default function CartaoUsuario() {
    const usuario = useSessao()?.usuario;
    const navegar = useNavigate();

    if (!usuario) return null;

    function sair() {
        limparSessao();
        navegar('/login', { replace: true });
    }

    return <div className="cartao-usuario">
        <button type="button" className="cartao-usuario-sair" aria-label="Sair" title="Sair" onClick={sair}>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                    d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"
                    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                />
            </svg>
        </button>

        <p className="cartao-usuario-nome">Bem vindo, {primeiroNome(usuario.name)}</p>
        <span className={`perfil-home perfil-home--${usuario.role}`}>
            {PERFIS[usuario.role]?.rotulo ?? usuario.role}
        </span>
        <p className="cartao-usuario-login">{usuario.user} · {usuario.email}</p>

        <p className="cartao-usuario-data">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="2" />
                <path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            {dataPorExtenso()}
        </p>
    </div>;
}