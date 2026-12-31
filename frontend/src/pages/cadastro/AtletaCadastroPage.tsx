import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import CadastroShell from '../../components/cadastro/CadastroShell';
import CadastroSecao from '../../components/cadastro/CadastroSecao';
import CampoTexto from '../../components/cadastro/CampoTexto';
import CampoSelect from '../../components/cadastro/CampoSelect';
import CampoCombo from '../../components/cadastro/CampoCombo';
import CampoCheck from '../../components/cadastro/CampoCheck';
import ListaRepetivel from '../../components/cadastro/ListaRepetivel';
import { useModoCadastro } from '../../hooks/useModoCadastro';
import { useListaRepetivel } from '../../hooks/useListaRepetivel';
import { useDeficiencias } from '../../hooks/UseDeficiencias';
import { useModalidades } from '../../hooks/UseModalidades';
import { useCepBusca } from '../../hooks/UseCepBusca';
import {
    atualizarAtleta,
    buscarAtleta,
    criarAtleta,
} from '../../services/AtletaService';
import { ESTADOS_CIVIS, SEXOS, SIM_NAO, TIPOS_SANGUINEOS, UFS } from '../../constants/opcoes';
import {
    mascaraCep, mascaraCpf, mascaraNis, mascaraTelefone, soDigitos,
} from '../../utils/mascaras';
import type Opcao from '../../types/Opcao';
import type AtletaCadastro from '../../types/entidades/atleta/AtletaCadastro';
import type AtletaDetalhe from '../../types/entidades/atleta/AtletaDetalhe';

const FORM_INICIAL = {
    nome: '', sexo: '', tipo_sanguineo: '', data_nascimento: '', uf_nascimento: '', estado_civil: '',
    nome_mae: '', nome_pai: '', cuidados_especiais: '',
    telefone_1: '', telefone_2: '', email: '',
    cpf: '', nis: '', org_expedidor_documento: '', uf_registro_documento: '',
    data_expedicao_documento: '',
    responsavel: '', cpf_responsavel: '',
    endereco_cep: '', endereco_logradouro: '', endereco_numero: '',
    endereco_complemento: '', endereco_bairro: '', endereco_cidade: '', endereco_uf: '',
    validade_termo_imagem: '', data_emissao_atestado: '',
    data_admissao: '', esta_ativo: 'true', motivo_inatividade: '',
};
type Form = typeof FORM_INICIAL;

const hoje = () => new Date().toLocaleDateString('en-CA');
const t = (v: string) => v.trim() || null;
const d = (v: string) => soDigitos(v) || null;

function disponiveis(opcoes: Opcao[] = [], usados: string[], atual: string) {
    return opcoes.filter((o) => String(o.id) === atual || !usados.includes(String(o.id)));
}

function calcularVencimento(emissao: string): string {
    if (!emissao) return '';
    const [ano, mes, dia] = emissao.split('-').map(Number);
    if (!ano || !mes || !dia) return '';
    const dt = new Date(ano + 1, mes - 1, dia);
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, '0');
    const dd = String(dt.getDate()).padStart(2, '0');
    return `${y}-${m}-${dd}`;
}

function doDetalheParaForm(d: AtletaDetalhe['data']): Form {
    return {
        nome: d.nome,
        sexo: d.sexo,
        tipo_sanguineo: d.tipo_sanguineo ?? '',
        data_nascimento: d.data_nascimento ?? '',
        uf_nascimento: d.uf_nascimento ?? '',
        estado_civil: d.estado_civil ?? '',
        nome_mae: d.nome_mae ?? '',
        nome_pai: d.nome_pai ?? '',
        cuidados_especiais: d.cuidados_especiais ?? '',
        telefone_1: d.telefone_1 ?? '',
        telefone_2: d.telefone_2 ?? '',
        email: d.email ?? '',
        cpf: d.cpf,
        nis: d.nis ?? '',
        org_expedidor_documento: d.org_expedidor_documento ?? '',
        uf_registro_documento: d.uf_registro_documento ?? '',
        data_expedicao_documento: d.data_expedicao_documento ?? '',
        responsavel: d.responsavel ?? '',
        cpf_responsavel: d.cpf_responsavel ?? '',
        endereco_cep: d.endereco_cep ?? '',
        endereco_logradouro: d.endereco_logradouro ?? '',
        endereco_numero: d.endereco_numero ?? '',
        endereco_complemento: d.endereco_complemento ?? '',
        endereco_bairro: d.endereco_bairro ?? '',
        endereco_cidade: d.endereco_cidade ?? '',
        endereco_uf: d.endereco_uf ?? '',
        validade_termo_imagem: d.validade_termo_imagem ?? '',
        data_emissao_atestado: d.data_emissao_atestado ?? '',
        data_admissao: d.data_admissao,
        esta_ativo: d.esta_ativo ? 'true' : 'false',
        motivo_inatividade: d.motivo_inatividade ?? '',
    };
}

interface FormularioProps {
    id?: string;
    inicial?: AtletaDetalhe['data'];
}

export default function AtletaCadastroPage() {
    const { id } = useParams();

    const registro = useQuery({
        queryKey: ["atletas", "detalhe", id],
        queryFn: () => buscarAtleta(id!),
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
        inicial ? doDetalheParaForm(inicial) : { ...FORM_INICIAL, data_admissao: hoje() }
    );

    const defsLista = useListaRepetivel(
        () => ({ deficienciaId: '', possuiLaudo: false }),
        inicial?.deficiencias.map((x) => ({
            deficienciaId: String(x.deficiencia.id),
            possuiLaudo: x.possui_laudo,
        })),
    );

    const modsLista = useListaRepetivel(
        () => ({ modalidadeId: '', classe: '' }),
        inicial?.modalidades.map((x) => ({
            modalidadeId: String(x.modalidade.id),
            classe: x.classe ?? '',
        })),
    );

    const deficiencias = useDeficiencias();
    const modalidades = useModalidades();

    const cepQuery = useCepBusca(soDigitos(form.endereco_cep));
    const achado = cepQuery.data?.data;
    const endereco = achado
        ? { logradouro: achado.logradouro, bairro: achado.bairro, cidade: achado.cidade, uf: achado.uf }
        : {
            logradouro: form.endereco_logradouro,
            bairro: form.endereco_bairro,
            cidade: form.endereco_cidade,
            uf: form.endereco_uf,
        };

    const vencimentoAtestado = calcularVencimento(form.data_emissao_atestado);

    const temResponsavel = form.responsavel.trim() !== '';
    const temTelefone1 = form.telefone_1.trim() !== '';

    const { mutate, isPending } = useMutation({
        mutationFn: (dados: AtletaCadastro) =>
            id ? atualizarAtleta(id, dados) : criarAtleta(dados),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["atletas"] });
            navegar('/listagem/atletas');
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

    function aoMudarResponsavel(v: string) {
        setForm((f) => ({
            ...f,
            responsavel: v,
            cpf_responsavel: v.trim() === '' ? '' : f.cpf_responsavel,
        }));
    }

    function aoMudarTelefone1(v: string) {
        setForm((f) => ({
            ...f,
            telefone_1: v,
            telefone_2: v.trim() === '' ? '' : f.telefone_2,
        }));
    }

    function salvar() {
        const ativo = form.esta_ativo === 'true';

        mutate({
            nome: form.nome.trim(),
            data_nascimento: t(form.data_nascimento),
            uf_nascimento: t(form.uf_nascimento),
            sexo: form.sexo as 'M' | 'F',
            tipo_sanguineo: t(form.tipo_sanguineo),
            estado_civil: t(form.estado_civil),
            data_admissao: form.data_admissao,
            telefone_1: d(form.telefone_1),
            telefone_2: temTelefone1 ? d(form.telefone_2) : null,
            email: t(form.email),
            nis: d(form.nis),
            cpf: soDigitos(form.cpf),
            org_expedidor_documento: t(form.org_expedidor_documento),
            uf_registro_documento: t(form.uf_registro_documento),
            data_expedicao_documento: t(form.data_expedicao_documento),
            nome_mae: t(form.nome_mae),
            nome_pai: t(form.nome_pai),
            responsavel: t(form.responsavel),
            cpf_responsavel: temResponsavel ? d(form.cpf_responsavel) : null,
            endereco_cep: d(form.endereco_cep),
            endereco_logradouro: t(endereco.logradouro),
            endereco_numero: t(form.endereco_numero),
            endereco_complemento: t(form.endereco_complemento),
            endereco_bairro: t(endereco.bairro),
            endereco_cidade: t(endereco.cidade),
            endereco_uf: t(endereco.uf),
            validade_termo_imagem: t(form.validade_termo_imagem),
            data_emissao_atestado: t(form.data_emissao_atestado),
            data_vencimento_atestado: vencimentoAtestado || null,
            cuidados_especiais: t(form.cuidados_especiais),
            esta_ativo: ativo,
            motivo_inatividade: ativo ? null : t(form.motivo_inatividade),
            inativado_em: null,
            deficiencias: defsLista.itens.map((i) => ({
                deficiencia_id: Number(i.deficienciaId),
                possui_laudo: i.possuiLaudo,
            })),
            modalidades: modsLista.itens.map((i) => ({
                modalidade_id: Number(i.modalidadeId),
                classe: t(i.classe),
            })),
        });
    }

    const defsUsadas = defsLista.itens.map((i) => i.deficienciaId);
    const modsUsadas = modsLista.itens.map((i) => i.modalidadeId);
    const titulo = modo.existente ? 'Atleta' : 'Cadastro de Atleta';

    return <>
        <title>{titulo}</title>

        <style>{`
            .campo-sim .campo {
                background-color: #dcfce7;
            }
            .campo-nao .campo {
                background-color: #fee2e2;
            }
        `}</style>

        <CadastroShell
            titulo={titulo}
            modo={modo}
            salvando={isPending}
            aoSalvar={salvar}
            aoVoltar={() => navegar('/listagem/atletas')}
        >
            <CadastroSecao titulo="Dados pessoais">
                <CampoTexto {...campo('nome')} rotulo="Nome" obrigatorio maxLength={200} className="campo-duplo" />
                <CampoSelect {...campo('sexo')} rotulo="Sexo" obrigatorio opcoes={SEXOS} />
                <CampoSelect {...campo('tipo_sanguineo')} rotulo="Tipo sanguíneo" opcoes={TIPOS_SANGUINEOS} />
                <CampoTexto {...campo('data_nascimento')} obrigatorio rotulo="Data de nascimento" tipo="date" />
                <CampoCombo {...campo('uf_nascimento')} obrigatorio rotulo="UF de nascimento" opcoes={UFS} />
                <CampoSelect {...campo('estado_civil')} rotulo="Estado civil" opcoes={ESTADOS_CIVIS} />
                <CampoTexto {...campo('nome_mae')} rotulo="Nome da mãe" maxLength={200} className="campo-duplo" />
                <CampoTexto {...campo('nome_pai')} rotulo="Nome do pai" maxLength={200} className="campo-duplo" />
                <CampoTexto {...campo('cuidados_especiais')} rotulo="Cuidados especiais" maxLength={300} className="campo-largo" />
            </CadastroSecao>

            <CadastroSecao titulo="Situação">
                <CampoTexto {...campo('data_admissao')} rotulo="Data de admissão" tipo="date" obrigatorio />
                <CampoSelect
                    {...campo('esta_ativo')}
                    rotulo="Ativo"
                    obrigatorio
                    opcoes={SIM_NAO}
                    className={form.esta_ativo === 'true' ? 'campo-sim' : form.esta_ativo === 'false' ? 'campo-nao' : ''}
                />
                {form.esta_ativo === 'false' && (
                    <CampoTexto {...campo('motivo_inatividade')} rotulo="Motivo da inatividade" maxLength={100} />
                )}
            </CadastroSecao>

            <CadastroSecao titulo="Contato">
                <CampoTexto
                    id="telefone_1"
                    rotulo="Telefone 1"
                    tipo="tel"
                    mascara={mascaraTelefone}

                    valor={form.telefone_1}
                    aoMudar={aoMudarTelefone1}
                />
                <CampoTexto
                    id="telefone_2"
                    rotulo="Telefone 2"
                    tipo="tel"
                    mascara={mascaraTelefone}

                    valor={form.telefone_2}
                    aoMudar={(v) => setForm((f) => ({ ...f, telefone_2: v }))}
                    desabilitado={!temTelefone1}
                />
                <CampoTexto {...campo('email')} rotulo="E-mail" tipo="email" maxLength={100} />
            </CadastroSecao>

            <CadastroSecao titulo="Documentos">
                <CampoTexto {...campo('cpf')} rotulo="CPF" obrigatorio mascara={mascaraCpf} />
                <CampoTexto {...campo('nis')} rotulo="NIS" mascara={mascaraNis} dica="Número do PIS/PASEP/NIT" />
                <CampoTexto {...campo('data_expedicao_documento')} rotulo="Data de expedição" tipo="date" dica="Conforme consta no documento de identidade" />
                <CampoTexto {...campo('org_expedidor_documento')} rotulo="Órgão expedidor" maxLength={50} />
                <CampoCombo {...campo('uf_registro_documento')} rotulo="UF do registro" opcoes={UFS} />
            </CadastroSecao>

            <CadastroSecao titulo="Responsável">
                <CampoTexto
                    id="responsavel"
                    rotulo="Nome do responsável"
                    maxLength={20}
                    valor={form.responsavel}
                    aoMudar={aoMudarResponsavel}
                />
                <CampoTexto
                    id="cpf_responsavel"
                    rotulo="CPF do responsável"
                    mascara={mascaraCpf}

                    valor={form.cpf_responsavel}
                    aoMudar={(v) => setForm((f) => ({ ...f, cpf_responsavel: v }))}
                    desabilitado={!temResponsavel}
                />
            </CadastroSecao>

            <CadastroSecao titulo="Endereço">
                <CampoTexto
                    {...campo('endereco_cep')}
                    rotulo="CEP"
                    mascara={mascaraCep}

                    dica={
                        cepQuery.isFetching ? 'Buscando CEP...'
                            : cepQuery.isError ? 'CEP não encontrado. Preencha o endereço manualmente.'
                                : undefined
                    }
                />
                <CampoTexto
                    {...campo('endereco_logradouro')}
                    valor={endereco.logradouro}
                    desabilitado={!!achado}
                    rotulo="Logradouro"
                    maxLength={200}
                    className="campo-duplo"
                />
                <CampoTexto {...campo('endereco_numero')} rotulo="Número" maxLength={20} />
                <CampoTexto {...campo('endereco_complemento')} rotulo="Complemento" maxLength={200} />
                <CampoTexto
                    {...campo('endereco_bairro')}
                    valor={endereco.bairro}
                    desabilitado={!!achado}
                    rotulo="Bairro"
                    maxLength={200}
                />
                <CampoTexto
                    {...campo('endereco_cidade')}
                    valor={endereco.cidade}
                    desabilitado={!!achado}
                    rotulo="Cidade"
                    maxLength={200}
                />
                <CampoCombo
                    {...campo('endereco_uf')}
                    valor={endereco.uf}
                    desabilitado={!!achado}
                    rotulo="UF"
                    opcoes={UFS}
                />
            </CadastroSecao>

            <CadastroSecao titulo="Atestado e termo de imagem">
                <CampoTexto {...campo('validade_termo_imagem')} rotulo="Validade do termo de imagem" tipo="date" />
                <CampoTexto {...campo('data_emissao_atestado')} rotulo="Emissão do atestado" tipo="date" />
                <CampoTexto
                    id="data_vencimento_atestado"
                    rotulo="Vencimento do atestado"
                    tipo="date"
                    valor={vencimentoAtestado}
                    aoMudar={() => { }}
                    desabilitado
                    dica="Vencimento 1 ano após a emissão"
                />
            </CadastroSecao>

            <ListaRepetivel
                titulo="Deficiências"
                rotuloAdicionar="Adicionar deficiência"
                vazio="Nenhuma deficiência adicionada."
                itens={defsLista.itens}
                aoAdicionar={defsLista.adicionar}
                aoRemover={defsLista.remover}
            >
                {(item) => <>
                    <CampoCombo
                        id={`deficiencia-${item.chave}`}
                        rotulo="Deficiência"
                        obrigatorio
                        valor={item.deficienciaId}
                        opcoes={disponiveis(deficiencias.data, defsUsadas, item.deficienciaId)}
                        carregando={deficiencias.isLoading}
                        aoMudar={(v) => defsLista.atualizar(item.chave, { deficienciaId: v })}
                    />
                    <CampoCheck
                        id={`laudo-${item.chave}`}
                        rotulo="Laudo"
                        texto="Possui laudo"
                        marcado={item.possuiLaudo}
                        aoMudar={(m) => defsLista.atualizar(item.chave, { possuiLaudo: m })}
                    />
                </>}
            </ListaRepetivel>

            <ListaRepetivel
                titulo="Modalidades"
                rotuloAdicionar="Adicionar modalidade"
                vazio="Nenhuma modalidade adicionada."
                itens={modsLista.itens}
                aoAdicionar={modsLista.adicionar}
                aoRemover={modsLista.remover}
            >
                {(item) => <>
                    <CampoCombo
                        id={`modalidade-${item.chave}`}
                        rotulo="Modalidade"
                        obrigatorio
                        valor={item.modalidadeId}
                        opcoes={disponiveis(modalidades.data, modsUsadas, item.modalidadeId)}
                        carregando={modalidades.isLoading}
                        aoMudar={(v) => modsLista.atualizar(item.chave, { modalidadeId: v })}
                    />
                    <CampoTexto
                        id={`classe-${item.chave}`}
                        rotulo="Classe"
                        maxLength={100}
                        valor={item.classe}
                        aoMudar={(v) => modsLista.atualizar(item.chave, { classe: v })}
                    />
                </>}
            </ListaRepetivel>
        </CadastroShell>
    </>;
}