export default interface CepDetalhe {
    data: {
        id: number;
        cep: string;
        logradouro: string;
        bairro: string;
        cidade: string;
        uf: string;
    };
}