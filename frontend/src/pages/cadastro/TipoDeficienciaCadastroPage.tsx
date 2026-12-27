import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import CadastroShell from '../../components/cadastro/CadastroShell';
import CampoTexto from '../../components/cadastro/CampoTexto';
import { useModoCadastro } from '../../hooks/useModoCadastro';
import {
    atualizarTipoDeficiencia,
    buscarTipoDeficiencia,
    criarTipoDeficiencia,
} from '../../services/TipoDeficienciaService';
import type TipoDeficienciaCadastro from '../../types/entidades/tipoDeficiencia/TipoDeficienciaCadastro';

interface FormularioProps {
    id?: string;
    inicial?: { tipo: string; descricao: string };
}

// Carrega o registro (se houver :id) e só então monta o formulário,
// que usa os dados como valor inicial dos campos.
export default function TipoDeficienciaCadastroPage() {
    const { id } = useParams();

    const registro = useQuery({
        queryKey: ["tipos-deficiencias", "detalhe", id],
        queryFn: () => buscarTipoDeficiencia(id!),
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

    const [tipo, setTipo] = useState(inicial?.tipo ?? '');
    const [descricao, setDescricao] = useState(inicial?.descricao ?? '');

    const { mutate, isPending } = useMutation({
        mutationFn: (dados: TipoDeficienciaCadastro) =>
            id ? atualizarTipoDeficiencia(id, dados) : criarTipoDeficiencia(dados),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["tipos-deficiencias"] });
            navegar('/listagem/tipos-deficiencias');
        },
        meta: { sucesso: id ? 'Alterado.' : 'Cadastrado.' }
    });

    function salvar() {
        mutate({ tipo: tipo.trim(), descricao: descricao.trim() });
    }

    const titulo = modo.existente ? 'Tipo de Deficiência' : 'Cadastro de Tipo de Deficiência';

    return <>
        <title>{titulo}</title>

        <CadastroShell
            titulo={titulo}
            modo={modo}
            salvando={isPending}
            aoSalvar={salvar}
            aoVoltar={() => navegar('/listagem/tipos-deficiencias')}
        >
            <CampoTexto
                id="tipo"
                rotulo="Tipo"
                valor={tipo}
                aoMudar={setTipo}
                maxLength={2}
                minLength={2}
                obrigatorio
            />
            <CampoTexto
                id="descricao"
                rotulo="Descrição"
                valor={descricao}
                aoMudar={setDescricao}
                maxLength={100}
                obrigatorio
                className="campo-largo"
            />
        </CadastroShell>
    </>;
}