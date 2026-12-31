import './CabecalhoPagina.css';
import type { ReactNode } from 'react';
import { Link } from 'react-router';

interface AcaoCabecalho {
    rotulo: string;
    para?: string;
    aoClicar?: () => void;
    icone?: ReactNode;
}

interface CabecalhoPaginaProps {
    titulo: string;
    acao?: AcaoCabecalho;
    acoes?: AcaoCabecalho[];
    children?: ReactNode;
}

export default function CabecalhoPagina({ titulo, acao, acoes }: CabecalhoPaginaProps) {
    const lista = acoes ?? (acao ? [acao] : []);

    return <div className="cabecalho-pagina">
        <h2 className="titulo">{titulo}</h2>

        {lista.length > 0 && <div className="cabecalho-acoes">
            {lista.map((a, i) => a.para
                ? <Link key={i} to={a.para} className="botao-novo">
                    {a.icone ?? <IconeMais />}
                    {a.rotulo}
                </Link>
                : <button key={i} type="button" className="botao-novo" onClick={a.aoClicar}>
                    {a.icone ?? <IconeMais />}
                    {a.rotulo}
                </button>
            )}
        </div>}
    </div>;
}

function IconeMais() {
    return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
    </svg>;
}