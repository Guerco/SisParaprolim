import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import CadastroShell from '../../components/cadastro/CadastroShell';
import CampoTexto from '../../components/cadastro/CampoTexto';
import { criarTipoDeficiencia } from '../../services/TipoDeficienciaService';

export default function TipoDeficienciaCadastroPage() {
    const navegar = useNavigate();
    const queryClient = useQueryClient();

    const [tipo, setTipo] = useState('');
    const [descricao, setDescricao] = useState('');

    const { mutate, isPending } = useMutation({
        mutationFn: criarTipoDeficiencia,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["tipos-deficiencias"] });
            navegar('/listagem/tipos-deficiencias');
        },
    });

    function salvar() {
        mutate({ tipo: tipo.trim(), descricao: descricao.trim() });
    }

    return <>
        <title>Cadastro de Tipo de Deficiência</title>

        <CadastroShell
            titulo="Cadastro de Tipo de Deficiência"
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