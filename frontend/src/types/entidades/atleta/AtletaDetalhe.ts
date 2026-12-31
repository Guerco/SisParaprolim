export default interface AtletaDetalhe {
    data: {
        id: number;
        num_cad: string;
        nome: string;
        data_nascimento: string | null;
        uf_nascimento: string | null;
        sexo: 'M' | 'F';
        tipo_sanguineo: string | null;
        estado_civil: string | null;
        data_admissao: string;
        telefone_1: string | null;
        telefone_2: string | null;
        email: string | null;
        nis: string | null;
        cpf: string;
        org_expedidor_documento: string | null;
        uf_registro_documento: string | null;
        data_expedicao_documento: string | null;
        nome_mae: string | null;
        nome_pai: string | null;
        responsavel: string | null;
        cpf_responsavel: string | null;
        endereco_cep: string | null;
        endereco_logradouro: string | null;
        endereco_numero: string | null;
        endereco_complemento: string | null;
        endereco_bairro: string | null;
        endereco_cidade: string | null;
        endereco_uf: string | null;
        validade_termo_imagem: string | null;
        data_emissao_atestado: string | null;
        data_vencimento_atestado: string | null;
        cuidados_especiais: string | null;
        esta_ativo: boolean;
        inativado_em: string | null;
        motivo_inatividade: string | null;
        deficiencias: {
            id: number;
            possui_laudo: boolean;
            deficiencia: {
                id: number;
                cid_10: string;
                descricao_deficiencia: string;
                tipo_deficiencia: { id: number; tipo: string; descricao: string };
            };
        }[];
        modalidades: {
            id: number;
            classe: string | null;
            modalidade: { id: number; nome: string };
        }[];
    };
}