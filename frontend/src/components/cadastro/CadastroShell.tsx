import './CadastroShell.css';
import { useState, type FormEvent, type ReactNode } from 'react';
import type { ModoCadastro } from '../../hooks/useModoCadastro';

interface CadastroShellProps {
    titulo: string;
    children: ReactNode;
    salvando?: boolean;
    modo?: ModoCadastro;
    aoSalvar: () => void;
    aoVoltar: () => void;
}

export default function CadastroShell(
    { titulo, children, salvando = false, modo, aoSalvar, aoVoltar }: CadastroShellProps
) {
    const [destaque, setDestaque] = useState(false);
    const somenteLeitura = modo?.somenteLeitura ?? false;

    function aoEnviar(e: FormEvent) {
        e.preventDefault();
        aoSalvar();
    }

    return <form className="cadastro" onSubmit={aoEnviar}>
        <h2 className="titulo">{titulo}</h2>

        {/* clique em campo bloqueado cai aqui (pointer-events: none nos filhos) */}
        <div
            className={`cadastro-corpo${somenteLeitura ? ' somente-leitura' : ''}`}
            onClick={() => somenteLeitura && setDestaque(true)}
        >
            <fieldset className="cadastro-campos" disabled={somenteLeitura}>
                {children}
            </fieldset>
        </div>

        <div className="cadastro-acoes">
            <span className="cadastro-obrigatorios">
                Campos marcados com <span className="asterisco">*</span> são obrigatórios
            </span>

            <button type="button" className="botao botao--secundario" onClick={aoVoltar}>
                Voltar
            </button>

            {modo?.existente && (
                <button
                    type="button"
                    className={`botao botao--primario${destaque ? ' botao-destaque' : ''}`}
                    disabled={modo.editando}
                    onClick={modo.editar}
                    onAnimationEnd={() => setDestaque(false)}
                >
                    {modo.editando ? 'Editando' : 'Editar'}
                </button>
            )}

            <button
                type="submit"
                className="botao botao--primario"
                disabled={salvando || somenteLeitura}
            >
                {salvando ? 'Salvando...' : 'Salvar'}
            </button>
        </div>
    </form>;
}