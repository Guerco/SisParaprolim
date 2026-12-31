export default interface AtletaImportResultado {
    importados: number;
    erros: { linha: number; mensagem: string }[];
    erros_total?: number;
}