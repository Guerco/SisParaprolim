import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import CadastroShell from '../../components/cadastro/CadastroShell';
import CampoTexto from '../../components/cadastro/CampoTexto';
import { useModoCadastro } from '../../hooks/useModoCadastro';
import {
    atualizarModalidade,
    buscarModalidade,
    criarModalidade,
} from '../../services/ModalidadeService';
import type ModalidadeCadastro from '../../types/entidades/modalidade/ModalidadeCadastro';

interface FormularioProps {
    id?: string;
    inicial?: { nome: string };
}

// Carrega o registro (se houver :id) e só então monta o formulário,
// que usa os dados como valor inicial dos campos.
export default function ModalidadeCadastroPage() {
    const { id } = useParams();

    const registro = useQuery({
        queryKey: ["modalidades", "detalhe", id],
        queryFn: () => buscarModalidade(id!),
        enabled: id !== undefined,
        gcTime: 0, // sem cache: sempre abre com o dado atual do servidor
    });

    if (id !== undefined && !registro.data) {
        return <p className="carregando" role="status">Carregando...</p>;
    }

    return <Formulario id={id} inicial={registro.data?.data} />;
}

function Formulario({ id, inicial }: FormularioProps) {
    const navegar = useNavigate();
    const queryClient = useQueryClient();
    const modo = useModoCadastro(id);

    const [nome, setNome] = useState(inicial?.nome ?? '');

    const { mutate, isPending } = useMutation({
        mutationFn: (dados: ModalidadeCadastro) =>
            id ? atualizarModalidade(id, dados) : criarModalidade(dados),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["modalidades"] });
            navegar('/listagem/modalidades');
        },
        meta: { sucesso: id ? 'Alterado.' : 'Cadastrado.' }
    });

    function salvar() {
        mutate({ nome: nome.trim() });
    }

    const titulo = modo.existente ? 'Modalidade' : 'Cadastro de Modalidade';

    return <>
        <title>{titulo}</title>

        <CadastroShell
            titulo={titulo}
            modo={modo}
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