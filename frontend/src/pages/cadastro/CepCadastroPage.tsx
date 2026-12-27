import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import CadastroShell from '../../components/cadastro/CadastroShell';
import CampoTexto from '../../components/cadastro/CampoTexto';
import CampoCombo from '../../components/cadastro/CampoCombo';
import { useModoCadastro } from '../../hooks/useModoCadastro';
import {
    atualizarCep,
    buscarCepId,
    criarCep,
} from '../../services/CepService';
import { UFS } from '../../constants/opcoes';
import { mascaraCep, soDigitos } from '../../utils/mascaras';
import type CepCadastro from '../../types/entidades/cep/CepCadastro';

interface FormularioProps {
    id?: string;
    inicial?: {
        cep: string;
        logradouro: string;
        bairro: string;
        cidade: string;
        uf: string;
    };
}

// Carrega o registro (se houver :id) e só então monta o formulário,
// que usa os dados como valor inicial dos campos.
export default function CepCadastroPage() {
    const { id } = useParams();

    const registro = useQuery({
        queryKey: ["ceps", "detalhe", id],
        queryFn: () => buscarCepId(id!),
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

    // O campo CEP é exibido com máscara (00000-000), então aplicamos
    // mascaraCep no valor inicial para o usuário ver o formato correto.
    const [cep, setCep] = useState(mascaraCep(inicial?.cep ?? ''));
    const [logradouro, setLogradouro] = useState(inicial?.logradouro ?? '');
    const [bairro, setBairro] = useState(inicial?.bairro ?? '');
    const [cidade, setCidade] = useState(inicial?.cidade ?? '');
    const [uf, setUf] = useState(inicial?.uf ?? 'RJ');

    const { mutate, isPending } = useMutation({
        mutationFn: (dados: CepCadastro) =>
            id ? atualizarCep(id, dados) : criarCep(dados),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["ceps"] });
            navegar('/listagem/ceps');
        },
        meta: { sucesso: id ? 'Alterado.' : 'Cadastrado.' } 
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

    const titulo = modo.existente ? 'CEP' : 'Cadastro de CEP';

    return <>
        <title>{titulo}</title>

        <CadastroShell
            titulo={titulo}
            modo={modo}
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