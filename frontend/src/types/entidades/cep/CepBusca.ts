export default interface CepBusca {
    data: {
        id: number;
        cep: string;
        logradouro: string;
        bairro: string;
        cidade: string;
        uf: string;
    };
}