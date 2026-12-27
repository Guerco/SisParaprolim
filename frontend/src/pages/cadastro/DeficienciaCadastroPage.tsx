import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import CadastroShell from '../../components/cadastro/CadastroShell';
import CampoTexto from '../../components/cadastro/CampoTexto';
import CampoCombo from '../../components/cadastro/CampoCombo';
import { useModoCadastro } from '../../hooks/useModoCadastro';
import {
    atualizarDeficiencia,
    buscarDeficiencia,
    criarDeficiencia,
} from '../../services/DeficienciaService';
import { useTiposDeficiencia } from '../../hooks/useTiposDeficiencia';
import type DeficienciaCadastro from '../../types/entidades/deficiencia/DeficienciaCadastro';

interface FormularioProps {
    id?: string;
    inicial?: {
        cid_10: string;
        descricao_deficiencia: string;
        tipo_deficiencia: { id: number; tipo: string; descricao: string };
    };
}

// Carrega o registro (se houver :id) e só então monta o formulário,
// que usa os dados como valor inicial dos campos.
export default function DeficienciaCadastroPage() {
    const { id } = useParams();

    const registro = useQuery({
        queryKey: ["deficiencias", "detalhe", id],
        queryFn: () => buscarDeficiencia(id!),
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
    const tipos = useTiposDeficiencia();

    const [cid10, setCid10] = useState(inicial?.cid_10 ?? '');
    // O detalhe traz o tipo como objeto aninhado; o combo usa o id em string.
    const [tipoId, setTipoId] = useState(
        inicial?.tipo_deficiencia !== undefined
            ? String(inicial.tipo_deficiencia.id)
            : ''
    );
    const [descricao, setDescricao] = useState(inicial?.descricao_deficiencia ?? '');

    const { mutate, isPending } = useMutation({
        mutationFn: (dados: DeficienciaCadastro) =>
            id ? atualizarDeficiencia(id, dados) : criarDeficiencia(dados),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["deficiencias"] });
            navegar('/listagem/deficiencias');
        },
        meta: { sucesso: id ? 'Alterado.' : 'Cadastrado.' } 
    });

    function salvar() {
        mutate({
            cid_10: cid10.trim(),
            tipo_deficiencia_id: Number(tipoId),
            descricao_deficiencia: descricao.trim(),
        });
    }

    const titulo = modo.existente ? 'Deficiência' : 'Cadastro de Deficiência';

    return <>
        <title>{titulo}</title>

        <CadastroShell
            titulo={titulo}
            modo={modo}
            salvando={isPending}
            aoSalvar={salvar}
            aoVoltar={() => navegar('/listagem/deficiencias')}
        >
            <CampoTexto
                id="cid_10"
                rotulo="CID-10"
                valor={cid10}
                aoMudar={setCid10}
                maxLength={10}
                obrigatorio
            />
            <CampoCombo
                id="tipo_deficiencia_id"
                rotulo="Tipo"
                valor={tipoId}
                opcoes={tipos.data}
                carregando={tipos.isLoading}
                obrigatorio
                aoMudar={setTipoId}
            />
            <CampoTexto
                id="descricao_deficiencia"
                rotulo="Descrição"
                valor={descricao}
                aoMudar={setDescricao}
                maxLength={200}
                obrigatorio
                className="campo-largo"
            />
        </CadastroShell>
    </>;
}