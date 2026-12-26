import './Exclusao.css';
import { useEffect, useRef } from 'react';

interface ModalConfirmacaoProps {
    aberto: boolean;
    titulo: string;
    mensagem: string;
    rotuloConfirmar?: string;
    processando?: boolean;
    aoConfirmar: () => void;
    aoCancelar: () => void;
}

export default function ModalConfirmacao(
    {
        aberto, titulo, mensagem, rotuloConfirmar = 'Excluir',
        processando = false, aoConfirmar, aoCancelar,
    }: ModalConfirmacaoProps
) {
    const ref = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const d = ref.current;
        if (!d) return;
        if (aberto && !d.open) d.showModal();
        if (!aberto && d.open) d.close();
    }, [aberto]);

    return <dialog
        ref={ref}
        className="modal-perigo"
        onCancel={(e) => { e.preventDefault(); if (!processando) aoCancelar(); }} // Esc
        onClick={(e) => { if (e.target === ref.current && !processando) aoCancelar(); }} // fundo
    >
        <div className="modal-conteudo">
            <h3 className="modal-titulo">{titulo}</h3>
            <p className="modal-mensagem">{mensagem}</p>

            <div className="modal-acoes">
                <button type="button" className="botao" disabled={processando} onClick={aoCancelar}>
                    Cancelar
                </button>
                <button type="button" className="botao botao--perigo" disabled={processando} onClick={aoConfirmar}>
                    {processando ? 'Excluindo...' : rotuloConfirmar}
                </button>
            </div>
        </div>
    </dialog>;
}