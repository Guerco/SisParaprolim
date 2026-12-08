import { useState } from 'react';
import { useNavigate } from 'react-router';
import CadastroShell from '../../components/cadastro/CadastroShell';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { criarCep } from '../../services/CepService';
import { mascararCep, apenasNumeros } from '../../utils/formatadores';

export default function CepCadastroPage() {
    const navegar = useNavigate();

    // Estados do formulário
    const [cep, setCep] = useState('');
    const [logradouro, setLogradouro] = useState('');
    const [bairro, setBairro] = useState('');
    const [cidade, setCidade] = useState('');
    const [uf, setUf] = useState('');

    const queryClient = useQueryClient();

    const { mutate, isPending } = useMutation({
        mutationFn: criarCep,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["ceps"] });
            navegar('/listagem/ceps');
        },
    });

    function salvar() {
        mutate({ cep: apenasNumeros(cep), logradouro, bairro, cidade, uf });
    }

    return <>
        <title>Cadastro de CEP</title>

        <CadastroShell
            titulo="Cadastro de CEP"
            aoSalvar={salvar}
            aoVoltar={() => navegar('/listagem/ceps')}
            salvando={isPending}
        >
            <div className="filtro">
                <label className="rotulo" htmlFor="cep">CEP</label>
                <input
                    className="campo"
                    id="cep"
                    name="cep"
                    maxLength={9}
                    inputMode="numeric"
                    placeholder="00000-000"
                    required
                    value={cep}
                    onChange={(e) => setCep(mascararCep(e.target.value))}
                />
            </div>

            <div className="filtro campo-largo">
                <label className="rotulo" htmlFor="logradouro">Logradouro</label>
                <input
                    className="campo"
                    id="logradouro"
                    name="logradouro"
                    required
                    value={logradouro}
                    onChange={(e) => setLogradouro(e.target.value)}
                />
            </div>

            <div className="filtro">
                <label className="rotulo" htmlFor="bairro">Bairro</label>
                <input
                    className="campo"
                    id="bairro"
                    name="bairro"
                    required
                    value={bairro}
                    onChange={(e) => setBairro(e.target.value)}
                />
            </div>

            <div className="filtro">
                <label className="rotulo" htmlFor="cidade">Cidade</label>
                <input
                    className="campo"
                    id="cidade"
                    name="cidade"
                    required
                    value={cidade}
                    onChange={(e) => setCidade(e.target.value)}
                />
            </div>

            <div className="filtro">
                <label className="rotulo" htmlFor="uf">UF</label>
                <input
                    className="campo"
                    id="uf"
                    name="uf"
                    maxLength={2}
                    required
                    value={uf}
                    onChange={(e) => setUf(e.target.value)}
                />
            </div>
        </CadastroShell>
    </>;
}