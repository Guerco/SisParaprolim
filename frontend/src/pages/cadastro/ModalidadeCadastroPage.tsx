import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import CadastroShell from '../../components/cadastro/CadastroShell';
import CampoTexto from '../../components/cadastro/CampoTexto';
import { criarModalidade } from '../../services/ModalidadeService';

export default function ModalidadeCadastroPage() {
    const navegar = useNavigate();
    const queryClient = useQueryClient();

    const [nome, setNome] = useState('');

    const { mutate, isPending } = useMutation({
        mutationFn: criarModalidade,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["modalidades"] });
            navegar('/listagem/modalidades');
        },
    });

    function salvar() {
        mutate({ nome: nome.trim() });
    }

    return <>
        <title>Cadastro de Modalidade</title>

        <CadastroShell
            titulo="Cadastro de Modalidade"
            salvando={isPending}
            aoSalvar={salvar}
            aoVoltar={() => navegar('/listagem/modalidades')}
        >
            <CampoTexto
                id="nome"
                rotulo="Nome"
                valor={nome}
                aoMudar={setNome}
                maxLength={200}
                obrigatorio
                className="campo-largo"
            />
        </CadastroShell>
    </>;
}