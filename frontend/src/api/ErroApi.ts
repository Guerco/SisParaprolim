export type CamposErro = Record<string, string[]>;

interface DadosErroApi {
    mensagem: string;
    status: number|null;
    campos?: CamposErro;
    critico?: boolean;
}

export default class ErroApi extends Error {
    status: number | null;
    campos?: CamposErro;
    critico?: boolean;

    constructor(
        {mensagem, status, campos, critico = false}: DadosErroApi
    ) {
        super(mensagem);
        this.name = 'ErroApi';
        this.status = status;
        this.campos = campos;
        this.critico = critico;
    }
}