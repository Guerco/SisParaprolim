export default interface AtletaImportResultado {
    importados: number;
    erros: {
        linha: number;
        mensagem: string;
        dados: Record<string, string>;
    }[];
    erros_total?: number;
}