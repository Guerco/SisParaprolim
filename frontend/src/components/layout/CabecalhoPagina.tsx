import './CabecalhoPagina.css';
import type { ReactNode } from 'react';
import { Link } from 'react-router';

interface CabecalhoPaginaProps {
    titulo: string;
    acao?: { rotulo: string; para: string };
    children?: ReactNode;
}

export default function CabecalhoPagina({ titulo, acao }: CabecalhoPaginaProps) {
    return <div className="cabecalho-pagina">
        <h2 className="titulo">{titulo}</h2>

        {acao && <Link to={acao.para} className="botao-novo">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                    d="M12 5v14M5 12h14"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                />
            </svg>
            {acao.rotulo}
        </Link>}
    </div>;
}