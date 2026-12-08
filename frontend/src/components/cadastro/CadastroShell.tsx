import './CadastroShell.css';
import type { FormEvent, ReactNode } from 'react';

interface CadastroShellProps {
    titulo: string;
    children: ReactNode;
    salvando?: boolean;
    aoSalvar: () => void;
    aoVoltar: () => void;
}

export default function CadastroShell(
    { titulo, children, salvando = false, aoSalvar, aoVoltar }: CadastroShellProps
) {
    function aoEnviar(e: FormEvent) {
        e.preventDefault();
        aoSalvar();
    }

    return <form className="cadastro" onSubmit={aoEnviar}>
        <h2 className="titulo">{titulo}</h2>

        <div className="cadastro-corpo">{children}</div>

        <div className="cadastro-acoes">
            <button type="button" className="botao botao--secundario" onClick={aoVoltar}>
                Voltar
            </button>
            <button type="submit" className="botao botao--primario" disabled={salvando}>
                {salvando ? 'Salvando...' : 'Salvar'}
            </button>
        </div>
    </form>;
}