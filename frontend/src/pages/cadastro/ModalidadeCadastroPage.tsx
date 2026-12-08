import { useState } from 'react';
import { useNavigate } from 'react-router';
import CadastroShell from '../../components/cadastro/CadastroShell';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { criarModalidade } from '../../services/ModalidadeService';

export default function ModalidadeCadastroPage() {
    const navegar = useNavigate();
    const [nome, setNome] = useState('');

    const queryClient = useQueryClient();

    const { mutate, isPending } = useMutation({
        mutationFn: criarModalidade,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["modalidades"] });
            navegar('/listagem/modalidades');
        },
    });

    function salvar() {
        mutate({ nome });
    }

    return <>
        <title>Cadastro de Modalidade</title>

        <CadastroShell
            titulo="Cadastro de Modalidade"
            aoSalvar={salvar}
            aoVoltar={() => navegar('/listagem/modalidades')}
            salvando={isPending}
        >
            <div className="filtro campo-largo">
                <label className="rotulo" htmlFor="nome">Nome</label>
                <input
                    className="campo"
                    id="nome"
                    name="nome"
                    required
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                />
            </div>
        </CadastroShell>
    </>;
}