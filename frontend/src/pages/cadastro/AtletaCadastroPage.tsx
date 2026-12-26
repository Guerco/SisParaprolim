import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import CadastroShell from '../../components/cadastro/CadastroShell';
import CadastroSecao from '../../components/cadastro/CadastroSecao';
import CampoTexto from '../../components/cadastro/CampoTexto';
import CampoSelect from '../../components/cadastro/CampoSelect';
import CampoCombo from '../../components/cadastro/CampoCombo';
import CampoCheck from '../../components/cadastro/CampoCheck';
import ListaRepetivel from '../../components/cadastro/ListaRepetivel';
import { useListaRepetivel } from '../../hooks/useListaRepetivel';
import { useDeficiencias } from '../../hooks/UseDeficiencias';
import { useModalidades } from '../../hooks/UseModalidades';
import { useCepBusca } from '../../hooks/UseCepBusca';
import { criarAtleta } from '../../services/AtletaService';
import { ESTADOS_CIVIS, SEXOS, SIM_NAO, UFS } from '../../constants/opcoes';
import {
    mascaraCep, mascaraCpf, mascaraNis, mascaraTelefone, soDigitos,
} from '../../utils/mascaras';
import type Opcao from '../../types/Opcao';

const FORM_INICIAL = {
    nome: '', sexo: '', data_nascimento: '', uf_nascimento: '', estado_civil: '',
    nome_mae: '', nome_pai: '', cuidados_especiais: '',
    telefone_1: '', telefone_2: '', email: '',
    cpf: '', nis: '', org_expedidor_documento: '', uf_registro_documento: '',
    data_expedicao_documento: '',
    responsavel: '', cpf_responsavel: '',
    endereco_cep: '', endereco_logradouro: '', endereco_numero: '',
    endereco_complemento: '', endereco_bairro: '', endereco_cidade: '', endereco_uf: '',
    validade_termo_imagem: '', data_emissao_atestado: '', data_vencimento_atestado: '',
    data_admissao: '', esta_ativo: 'true', motivo_inatividade: '',
};
type Form = typeof FORM_INICIAL;

const hoje = () => new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD local
const t = (v: string) => v.trim() || null;
const d = (v: string) => soDigitos(v) || null;

// remove das opções as já escolhidas em outras linhas (o back tem UNIQUE)
function disponiveis(opcoes: Opcao[] = [], usados: string[], atual: string) {
    return opcoes.filter((o) => String(o.id) === atual || !usados.includes(String(o.id)));
}

export default function AtletaCadastroPage() {
    const navegar = useNavigate();
    const queryClient = useQueryClient();

    const [form, setForm] = useState<Form>(() => ({ ...FORM_INICIAL, data_admissao: hoje() }));
    const defs = useListaRepetivel(() => ({ deficienciaId: '', possuiLaudo: false }));
    const mods = useListaRepetivel(() => ({ modalidadeId: '', classe: '' }));

    const deficiencias = useDeficiencias();
    const modalidades = useModalidades();

    // CEP: com 8 dígitos busca na base; se achar, preenche e trava o endereço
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

    const { mutate, isPending } = useMutation({
        mutationFn: criarAtleta,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["atletas"] });
            navegar('/listagem/atletas');
        },
    });

    // id + valor + aoMudar de um campo do form
    function campo(nome: keyof Form) {
        return {
            id: nome,
            valor: form[nome],
            aoMudar: (v: string) => setForm((f) => ({ ...f, [nome]: v })),
        };
    }

    function salvar() {
        const ativo = form.esta_ativo === 'true';

        mutate({
            nome: form.nome.trim(),
            data_nascimento: t(form.data_nascimento),
            uf_nascimento: t(form.uf_nascimento),
            sexo: form.sexo as 'M' | 'F',
            estado_civil: t(form.estado_civil),
            data_admissao: form.data_admissao,
            telefone_1: d(form.telefone_1),
            telefone_2: d(form.telefone_2),
            email: t(form.email),
            nis: d(form.nis),
            cpf: soDigitos(form.cpf),
            org_expedidor_documento: t(form.org_expedidor_documento),
            uf_registro_documento: t(form.uf_registro_documento),
            data_expedicao_documento: t(form.data_expedicao_documento),
            nome_mae: t(form.nome_mae),
            nome_pai: t(form.nome_pai),
            responsavel: t(form.responsavel),
            cpf_responsavel: d(form.cpf_responsavel),
            endereco_cep: d(form.endereco_cep),
            endereco_logradouro: t(endereco.logradouro),
            endereco_numero: t(form.endereco_numero),
            endereco_complemento: t(form.endereco_complemento),
            endereco_bairro: t(endereco.bairro),
            endereco_cidade: t(endereco.cidade),
            endereco_uf: t(endereco.uf),
            validade_termo_imagem: t(form.validade_termo_imagem),
            data_emissao_atestado: t(form.data_emissao_atestado),
            data_vencimento_atestado: t(form.data_vencimento_atestado),
            cuidados_especiais: t(form.cuidados_especiais),
            esta_ativo: ativo,
            motivo_inatividade: ativo ? null : t(form.motivo_inatividade),
            inativado_em: null,
            deficiencias: defs.itens.map((i) => ({
                deficiencia_id: Number(i.deficienciaId),
                possui_laudo: i.possuiLaudo,
            })),
            modalidades: mods.itens.map((i) => ({
                modalidade_id: Number(i.modalidadeId),
                classe: t(i.classe),
            })),
        });
    }

    const defsUsadas = defs.itens.map((i) => i.deficienciaId);
    const modsUsadas = mods.itens.map((i) => i.modalidadeId);

    return <>
        <title>Cadastro de Atleta</title>

        <CadastroShell
            titulo="Cadastro de Atleta"
            salvando={isPending}
            aoSalvar={salvar}
            aoVoltar={() => navegar('/listagem/atletas')}
        >
            <CadastroSecao titulo="Dados pessoais">
                <CampoTexto {...campo('nome')} rotulo="Nome" obrigatorio maxLength={200} className="campo-duplo" />
                <CampoSelect {...campo('sexo')} rotulo="Sexo" obrigatorio opcoes={SEXOS} />
                <CampoTexto {...campo('data_nascimento')} obrigatorio rotulo="Data de nascimento" tipo="date" />
                <CampoCombo {...campo('uf_nascimento')} obrigatorio rotulo="UF de nascimento" opcoes={UFS} />
                <CampoSelect {...campo('estado_civil')} rotulo="Estado civil" opcoes={ESTADOS_CIVIS} />
                <CampoTexto {...campo('nome_mae')} rotulo="Nome da mãe" maxLength={200} className="campo-duplo" />
                <CampoTexto {...campo('nome_pai')} rotulo="Nome do pai" maxLength={200} className="campo-duplo" />
                <CampoTexto {...campo('cuidados_especiais')} rotulo="Cuidados especiais" maxLength={300} className="campo-largo" />
            </CadastroSecao>

            <CadastroSecao titulo="Situação">
                <CampoTexto {...campo('data_admissao')} rotulo="Data de admissão" tipo="date" obrigatorio />
                <CampoSelect {...campo('esta_ativo')} rotulo="Ativo" obrigatorio opcoes={SIM_NAO} />
                {form.esta_ativo === 'false' && (
                    <CampoTexto {...campo('motivo_inatividade')} rotulo="Motivo da inatividade" maxLength={100} />
                )}
            </CadastroSecao>

            <CadastroSecao titulo="Contato">
                <CampoTexto {...campo('telefone_1')} rotulo="Telefone 1" tipo="tel" mascara={mascaraTelefone} minLength={14} />
                <CampoTexto {...campo('telefone_2')} rotulo="Telefone 2" tipo="tel" mascara={mascaraTelefone} minLength={14} />
                <CampoTexto {...campo('email')} rotulo="E-mail" tipo="email" maxLength={100} />
            </CadastroSecao>

            <CadastroSecao titulo="Documentos">
                <CampoTexto {...campo('cpf')} rotulo="CPF" obrigatorio mascara={mascaraCpf} minLength={14} />
                <CampoTexto {...campo('nis')} rotulo="NIS" mascara={mascaraNis} minLength={14} />
                <CampoTexto {...campo('data_expedicao_documento')} rotulo="Data de expedição" tipo="date" />
                <CampoTexto {...campo('org_expedidor_documento')} rotulo="Órgão expedidor" maxLength={50} />
                <CampoCombo {...campo('uf_registro_documento')} rotulo="UF do registro" opcoes={UFS} />
            </CadastroSecao>

            <CadastroSecao titulo="Responsável">
                <CampoTexto {...campo('responsavel')} rotulo="Nome do responsável" maxLength={20} />
                <CampoTexto {...campo('cpf_responsavel')} rotulo="CPF do responsável" mascara={mascaraCpf} minLength={14} />
            </CadastroSecao>

            <CadastroSecao titulo="Endereço">
                <CampoTexto
                    {...campo('endereco_cep')}
                    rotulo="CEP"
                    mascara={mascaraCep}
                    minLength={9}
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
                <CampoTexto {...campo('data_vencimento_atestado')} rotulo="Vencimento do atestado" tipo="date" />
            </CadastroSecao>

            <ListaRepetivel
                titulo="Deficiências"
                rotuloAdicionar="Adicionar deficiência"
                vazio="Nenhuma deficiência adicionada."
                itens={defs.itens}
                aoAdicionar={defs.adicionar}
                aoRemover={defs.remover}
            >
                {(item) => <>
                    <CampoCombo
                        id={`deficiencia-${item.chave}`}
                        rotulo="Deficiência"
                        obrigatorio
                        valor={item.deficienciaId}
                        opcoes={disponiveis(deficiencias.data, defsUsadas, item.deficienciaId)}
                        carregando={deficiencias.isLoading}
                        aoMudar={(v) => defs.atualizar(item.chave, { deficienciaId: v })}
                    />
                    <CampoCheck
                        id={`laudo-${item.chave}`}
                        rotulo="Laudo"
                        texto="Possui laudo"
                        marcado={item.possuiLaudo}
                        aoMudar={(m) => defs.atualizar(item.chave, { possuiLaudo: m })}
                    />
                </>}
            </ListaRepetivel>

            <ListaRepetivel
                titulo="Modalidades"
                rotuloAdicionar="Adicionar modalidade"
                vazio="Nenhuma modalidade adicionada."
                itens={mods.itens}
                aoAdicionar={mods.adicionar}
                aoRemover={mods.remover}
            >
                {(item) => <>
                    <CampoCombo
                        id={`modalidade-${item.chave}`}
                        rotulo="Modalidade"
                        obrigatorio
                        valor={item.modalidadeId}
                        opcoes={disponiveis(modalidades.data, modsUsadas, item.modalidadeId)}
                        carregando={modalidades.isLoading}
                        aoMudar={(v) => mods.atualizar(item.chave, { modalidadeId: v })}
                    />
                    <CampoTexto
                        id={`classe-${item.chave}`}
                        rotulo="Classe"
                        maxLength={100}
                        valor={item.classe}
                        aoMudar={(v) => mods.atualizar(item.chave, { classe: v })}
                    />
                </>}
            </ListaRepetivel>
        </CadastroShell>
    </>;
}