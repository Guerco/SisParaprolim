import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import CadastroShell from '../../components/cadastro/CadastroShell';
import { criarDeficiencia } from '../../services/DeficienciaService';
import { useTiposDeficiencia } from '../../hooks/useTiposDeficiencia';
import CampoSelect from '../../components/cadastro/CampoSelect';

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
            cid_10: cid10,
            tipo_deficiencia_id: Number(tipoId),
            descricao_deficiencia: descricao,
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
            <div className="filtro">
                <label className="rotulo" htmlFor="cid_10">CID-10</label>
                <input
                    className="campo"
                    id="cid_10"
                    name="cid_10"
                    maxLength={10}
                    required
                    value={cid10}
                    onChange={(e) => setCid10(e.target.value)}
                />
            </div>

            <CampoSelect
                id="tipo_deficiencia_id"
                rotulo="Tipo"
                valor={tipoId}
                opcoes={tipos.data}
                carregando={tipos.isLoading}
                obrigatorio
                aoMudar={setTipoId}
            />

            <div className="filtro campo-largo">
                <label className="rotulo" htmlFor="descricao_deficiencia">Descrição</label>
                <input
                    className="campo"
                    id="descricao_deficiencia"
                    name="descricao_deficiencia"
                    required
                    value={descricao}
                    onChange={(e) => setDescricao(e.target.value)}
                />
            </div>
        </CadastroShell>
    </>;
}