import './Exclusao.css';
import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import ModalConfirmacao from './ModalConfirmacao';

interface BotaoExcluirProps {
    id: number;
    excluir: (id: number) => Promise<unknown>;
    chaveLista: string[];
    mensagem?: string;
}

export default function BotaoExcluir(
    { id, excluir, chaveLista, mensagem = 'Tem certeza que deseja excluir este registro? Essa ação não pode ser desfeita.' }: BotaoExcluirProps
) {
    const queryClient = useQueryClient();
    const [aberto, setAberto] = useState(false);

    const { mutate, isPending } = useMutation({
        mutationFn: () => excluir(id),
        onSuccess: () => {
            setAberto(false);
            queryClient.invalidateQueries({ queryKey: chaveLista });
        },
        onError: () => setAberto(false), // tratamento de erros entra na etapa própria
        meta: { sucesso: 'Removido.' } 
    });

    return <>
        <button
            type="button"
            className="botao botao-icone botao-excluir"
            aria-label="Excluir"
            title="Excluir"
            onClick={() => setAberto(true)}
        >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" width="18" height="18">
                <path
                    d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </button>

        <ModalConfirmacao
            aberto={aberto}
            titulo="Excluir registro"
            mensagem={mensagem}
            processando={isPending}
            aoConfirmar={() => mutate()}
            aoCancelar={() => setAberto(false)}
        />
    </>;
}