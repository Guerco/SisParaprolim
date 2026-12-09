import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import CadastroShell from '../../components/cadastro/CadastroShell';
import CampoTexto from '../../components/cadastro/CampoTexto';
import CampoCombo from '../../components/cadastro/CampoCombo';
import { criarCep } from '../../services/CepService';
import { UFS } from '../../constants/opcoes';
import { mascaraCep, soDigitos } from '../../utils/mascaras';

export default function CepCadastroPage() {
    const navegar = useNavigate();
    const queryClient = useQueryClient();

    const [cep, setCep] = useState('');
    const [logradouro, setLogradouro] = useState('');
    const [bairro, setBairro] = useState('');
    const [cidade, setCidade] = useState('');
    const [uf, setUf] = useState('RJ');

    const { mutate, isPending } = useMutation({
        mutationFn: criarCep,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["ceps"] });
            navegar('/listagem/ceps');
        },
    });

    function salvar() {
        mutate({
            cep: soDigitos(cep),
            logradouro: logradouro.trim(),
            bairro: bairro.trim(),
            cidade: cidade.trim(),
            uf,
        });
    }

    return <>
        <title>Cadastro de CEP</title>

        <CadastroShell
            titulo="Cadastro de CEP"
            salvando={isPending}
            aoSalvar={salvar}
            aoVoltar={() => navegar('/listagem/ceps')}
        >
            <CampoTexto
                id="cep"
                rotulo="CEP"
                valor={cep}
                aoMudar={setCep}
                mascara={mascaraCep}
                minLength={9}
                obrigatorio
            />
            <CampoTexto
                id="logradouro"
                rotulo="Logradouro"
                valor={logradouro}
                aoMudar={setLogradouro}
                maxLength={200}
                obrigatorio
                className="campo-duplo"
            />
            <CampoTexto
                id="bairro"
                rotulo="Bairro"
                valor={bairro}
                aoMudar={setBairro}
                maxLength={200}
                obrigatorio
            />
            <CampoTexto
                id="cidade"
                rotulo="Cidade"
                valor={cidade}
                aoMudar={setCidade}
                maxLength={200}
                obrigatorio
            />
            <CampoCombo
                id="uf"
                rotulo="UF"
                valor={uf}
                opcoes={UFS}
                obrigatorio
                aoMudar={setUf}
            />
        </CadastroShell>
    </>;
}