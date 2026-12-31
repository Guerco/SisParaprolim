type Txt = string | null;

export default interface AtletaCadastro {
    nome: string;
    data_nascimento: Txt;
    uf_nascimento: Txt;
    sexo: 'M' | 'F';
    tipo_sanguineo: Txt;
    estado_civil: Txt;
    data_admissao: string;
    telefone_1: Txt;
    telefone_2: Txt;
    email: Txt;
    nis: Txt;
    cpf: string;
    org_expedidor_documento: Txt;
    uf_registro_documento: Txt;
    data_expedicao_documento: Txt;
    nome_mae: Txt;
    nome_pai: Txt;
    responsavel: Txt;
    cpf_responsavel: Txt;
    endereco_cep: Txt;
    endereco_logradouro: Txt;
    endereco_numero: Txt;
    endereco_complemento: Txt;
    endereco_bairro: Txt;
    endereco_cidade: Txt;
    endereco_uf: Txt;
    validade_termo_imagem: Txt;
    data_emissao_atestado: Txt;
    data_vencimento_atestado: Txt;
    cuidados_especiais: Txt;
    esta_ativo: boolean;
    motivo_inatividade: Txt;
    inativado_em: Txt;
    deficiencias: { deficiencia_id: number; possui_laudo: boolean }[];
    modalidades: { modalidade_id: number; classe: Txt }[];
}