import { somCritico, somErro } from "./som";

export type TipoNotificacao = 'sucesso' | 'erro' | 'critico';

export interface Notificacao {
    id: number;
    tipo: TipoNotificacao;
    mensagem: string;
}

// ms até fechar sozinha; null = só fecha clicando
export const DURACAO: Record<TipoNotificacao, number | null> = {
    sucesso: 3000,
    erro: 10000,
    critico: null,
};

let lista: Notificacao[] = [];
let proximoId = 0;
const ouvintes = new Set<() => void>();

function emitir(nova: Notificacao[]) {
    lista = nova; // sempre um array novo, senão o React não percebe a mudança
    ouvintes.forEach((o) => o());
}

// export function notificar(tipo: TipoNotificacao, mensagem: string) {
//     // dedupe: idêntica já na tela não empilha outra
//     if (lista.some((n) => n.tipo === tipo && n.mensagem === mensagem)) return;
//     emitir([...lista, { id: proximoId++, tipo, mensagem }]);
// }

export function notificar(tipo: TipoNotificacao, mensagem: string) {
    if (lista.some((n) => n.tipo === tipo && n.mensagem === mensagem)) return;
    if (tipo === 'erro') somErro();
    if (tipo === 'critico') somCritico();
    emitir([...lista, { id: proximoId++, tipo, mensagem }]);
}

export function fechar(id: number) {
    emitir(lista.filter((n) => n.id !== id));
}

// chamada ao iniciar uma mutation: limpa só os erros de validação
export function limparErros() {
    if (lista.some((n) => n.tipo === 'erro')) {
        emitir(lista.filter((n) => n.tipo !== 'erro'));
    }
}

export function assinar(ouvinte: () => void) {
    ouvintes.add(ouvinte);
    return () => { ouvintes.delete(ouvinte); };
}

export const obterNotificacoes = () => lista;