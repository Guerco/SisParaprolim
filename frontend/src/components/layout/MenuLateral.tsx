import { PERFIS, primeiroNome } from '../../auth/perfis';
import { sair } from '../../auth/sair';
import { usePode } from '../../auth/usePode';
import { useSessao } from '../../auth/useSessao';
import LogoLink from './LogoLink';
import MenuItem from './MenuItem';
import { filtrarMenu, ITENS_MENU } from './itensMenu';

interface MenuLateralProps {
    aberto: boolean;
    aoFechar: () => void;
}

export default function MenuLateral({ aberto, aoFechar }: MenuLateralProps) {
    const usuario = useSessao()?.usuario;
    const pode = usePode();
    const itens = filtrarMenu(ITENS_MENU, pode);

    return <aside
        id="menu-lateral"
        className={`menu-lateral${aberto ? ' aberto' : ''}`}
        aria-label="Menu principal"
    >
        <div className="menu-topo">
            <LogoLink aoClicar={aoFechar} />

            <button
                type="button"
                className="botao-hamburguer"
                aria-label="Fechar menu"
                onClick={aoFechar}
            >
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                        d="M6 6l12 12M18 6 6 18"
                        stroke="currentColor"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                    />
                </svg>
            </button>
        </div>

        {usuario && <div className="menu-usuario">
            <div className="menu-usuario-info">
                <p className="menu-ola" title={usuario.name}>
                    Olá, {primeiroNome(usuario.name)}
                </p>
                <span className={`selo-perfil selo-perfil--${usuario.role}`}>
                    {PERFIS[usuario.role]?.rotulo ?? usuario.role}
                </span>
            </div>

            <button
                type="button"
                className="botao-sair"
                aria-label="Sair"
                title="Sair"
                onClick={sair}
            >
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" width="18" height="18">
                    <path
                        d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </button>
        </div>}

        <nav>
            <ul className="menu-itens">
                {itens.map((item) => (
                    <MenuItem key={item.descricao} item={item} aoNavegar={aoFechar} />
                ))}
            </ul>
        </nav>
    </aside>;
}