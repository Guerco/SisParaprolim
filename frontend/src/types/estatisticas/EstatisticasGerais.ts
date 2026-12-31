export default interface EstatisticasGerais {
    total_atletas: number;
    total_atletas_ativos: number;
    total_atletas_inativos: number;
    total_atletas_atestado_expirado: number;
    modalidades: { id: number; modalidade: string; total_atletas: number }[];
}