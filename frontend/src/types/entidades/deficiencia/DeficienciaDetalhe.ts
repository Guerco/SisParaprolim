export default interface DeficienciaDetalhe {
    data: {
        id: number;
        cid_10: string;
        descricao_deficiencia: string;
        tipo_deficiencia: {
            id: number;
            tipo: string;
            descricao: string;
        };
    };
}