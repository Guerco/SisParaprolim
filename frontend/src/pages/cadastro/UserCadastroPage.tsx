import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import CadastroShell from '../../components/cadastro/CadastroShell';
import CadastroSecao from '../../components/cadastro/CadastroSecao';
import CampoTexto from '../../components/cadastro/CampoTexto';
import CampoSelect from '../../components/cadastro/CampoSelect';
import CampoSenha from '../../components/elementos/CampoSenha';
import { useModoCadastro } from '../../hooks/useModoCadastro';
import {
    atualizarUser,
    buscarUser,
    criarUser,
} from '../../services/UserService';
import type UserCadastro from '../../types/entidades/user/UserCadastro';
import type UserDetalhe from '../../types/entidades/user/UserDetalhe';

const FORM_INICIAL = {
    name: '',
    user: '',
    email: '',
    password: '',
    role: 'cadastro',
};
type Form = typeof FORM_INICIAL;

const ROLES = [
    { id: 'admin', rotulo: 'Administrador' },
    { id: 'professor', rotulo: 'Professor' },
    { id: 'cadastro', rotulo: 'Cadastro' },
];

function doDetalheParaForm(d: UserDetalhe['data']): Form {
    return {
        name: d.name,
        user: d.user,
        email: d.email ?? '',
        password: '',
        role: d.role,
    };
}

interface FormularioProps {
    id?: string;
    inicial?: UserDetalhe['data'];
}

export default function UserCadastroPage() {
    const { id } = useParams();

    const registro = useQuery({
        queryKey: ["users", "detalhe", id],
        queryFn: () => buscarUser(id!),
        enabled: id !== undefined,
        gcTime: 0,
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

    const [form, setForm] = useState<Form>(() =>
        inicial ? doDetalheParaForm(inicial) : { ...FORM_INICIAL }
    );

    const { mutate, isPending } = useMutation({
        mutationFn: (dados: UserCadastro) =>
            id ? atualizarUser(id, dados) : criarUser(dados),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["users"] });
            navegar('/listagem/users');
        },
        meta: { sucesso: id ? 'Alterado.' : 'Cadastrado.' }
    });

    function campo(nome: keyof Form) {
        return {
            id: nome,
            valor: form[nome],
            aoMudar: (v: string) => setForm((f) => ({ ...f, [nome]: v })),
        };
    }

    function salvar() {
        const dados: UserCadastro = {
            name: form.name.trim(),
            user: form.user.trim(),
            email: form.email.trim() || null,
            role: form.role as UserCadastro['role'],
        };

        if (form.password.trim() !== '') {
            dados.password = form.password;
        }

        mutate(dados);
    }

    const titulo = modo.existente ? 'Usuário' : 'Cadastro de Usuário';

    return <>
        <title>{titulo}</title>

        <CadastroShell
            titulo={titulo}
            modo={modo}
            salvando={isPending}
            aoSalvar={salvar}
            aoVoltar={() => navegar('/listagem/users')}
        >
            <CadastroSecao titulo="Dados do usuário">
                <CampoTexto
                    {...campo('name')}
                    rotulo="Nome"
                    obrigatorio
                    maxLength={200}
                    className="campo-duplo"
                />
                <CampoTexto
                    {...campo('user')}
                    rotulo="Usuário"
                    obrigatorio
                    maxLength={50}
                    minLength={3}
                />
                <CampoTexto
                    {...campo('email')}
                    rotulo="E-mail"
                    tipo="email"
                    maxLength={100}
                    className="campo-duplo"
                />
                <CampoSenha
                    {...campo('password')}
                    rotulo="Senha"
                    obrigatorio={!modo.existente}
                    minLength={3}
                    dica={modo.existente ? 'Deixe em branco para manter a senha atual.' : undefined}
                />
                <CampoSelect
                    {...campo('role')}
                    rotulo="Nível de acesso"
                    obrigatorio
                    opcoes={ROLES}
                />
            </CadastroSecao>
        </CadastroShell>
    </>;
}