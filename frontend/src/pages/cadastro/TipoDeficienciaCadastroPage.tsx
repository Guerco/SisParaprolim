import { useState } from 'react';
import { useNavigate } from 'react-router';
import CadastroShell from '../../components/cadastro/CadastroShell';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { criarTipoDeficiencia } from '../../services/TipoDeficienciaService';

export default function TipoDeficienciaCadastroPage() {
    const navegar = useNavigate();
    const [tipo, setTipo] = useState('');
    const [descricao, setDescricao] = useState('');

    // dentro do componente, junto dos useState:
    const queryClient = useQueryClient();

    const { mutate, isPending } = useMutation({
        mutationFn: criarTipoDeficiencia,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["tipos-deficiencias"] });
            navegar('/listagem/tipos-deficiencias');
        },
    });

    function salvar() {
        mutate({ tipo, descricao });
    }

    return <>
        <title>Cadastro de Tipo de Deficiência</title>

        <CadastroShell
            titulo="Cadastro de Tipo de Deficiência"
            aoSalvar={salvar}
            aoVoltar={() => navegar('/listagem/tipos-deficiencias')}
            salvando={isPending}
        >
            <div className="filtro">
                <label className="rotulo" htmlFor="tipo">Tipo</label>
                <input
                    className="campo"
                    id="tipo"
                    name="tipo"
                    maxLength={2}
                    required
                    value={tipo}
                    onChange={(e) => setTipo(e.target.value)}
                />
            </div>

            <div className="filtro campo-largo">
                <label className="rotulo" htmlFor="descricao">Descrição</label>
                <input
                    className="campo"
                    id="descricao"
                    name="descricao"
                    required
                    value={descricao}
                    onChange={(e) => setDescricao(e.target.value)}
                />
            </div>
        </CadastroShell>
    </>;
}