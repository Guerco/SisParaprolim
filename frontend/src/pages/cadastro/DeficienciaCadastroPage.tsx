import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import CadastroShell from '../../components/cadastro/CadastroShell';
import CampoTexto from '../../components/cadastro/CampoTexto';
import CampoCombo from '../../components/cadastro/CampoCombo';
import { criarDeficiencia } from '../../services/DeficienciaService';
import { useTiposDeficiencia } from '../../hooks/useTiposDeficiencia';

export default function DeficienciaCadastroPage() {
    const navegar = useNavigate();
    const queryClient = useQueryClient();
    const tipos = useTiposDeficiencia();

    const [cid10, setCid10] = useState('');
    const [tipoId, setTipoId] = useState('');
    const [descricao, setDescricao] = useState('');

    const { mutate, isPending } = useMutation({
        mutationFn: criarDeficiencia,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["deficiencias"] });
            navegar('/listagem/deficiencias');
        },
    });

    function salvar() {
        mutate({
            cid_10: cid10.trim(),
            tipo_deficiencia_id: Number(tipoId),
            descricao_deficiencia: descricao.trim(),
        });
    }

    return <>
        <title>Cadastro de Deficiência</title>

        <CadastroShell
            titulo="Cadastro de Deficiência"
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