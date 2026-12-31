import { MutationCache, QueryCache, QueryClient } from "@tanstack/react-query";
import ErroApi from "./ErroApi";
import { limparErros, notificar } from "../notificacoes/store";
import { assinarSessao, obterSessao } from "../auth/sessao";

function tratarErro(erro: unknown) {
    // cancelamento não é erro
    if (erro instanceof DOMException && erro.name === "AbortError") return;

    if (!(erro instanceof ErroApi)) {
        notificar("erro", "Ocorreu um erro inesperado.");
        return;
    }

    // 422: uma notificação por mensagem, vinda do back
    if (erro.status === 422 && erro.campos) {
        Object.values(erro.campos).flat().forEach((msg) => notificar("erro", msg));
        return;
    }

    notificar(erro.critico ? "critico" : "erro", erro.message);
}

export const queryClient = new QueryClient({
    queryCache: new QueryCache({
        onError: (erro, query) => {
            if (query.meta?.silencioso) return;
            tratarErro(erro);
        },
    }),
    mutationCache: new MutationCache({
        // nova tentativa de salvar: some o erro de validação anterior
        onMutate: () => limparErros(),
        onError: (erro, _variaveis, _contexto, mutation) => {
            if (mutation.meta?.silencioso) return;
            tratarErro(erro);
        },
        onSuccess: (_dados, _variaveis, _contexto, mutation) => {
            if (mutation.meta?.sucesso) notificar("sucesso", mutation.meta.sucesso);
        },
    }),
    defaultOptions: {
        queries: {
            // 4xx não adianta repetir; falha de rede/5xx tenta uma vez
            retry: (tentativas, erro) =>
                erro instanceof ErroApi && erro.status !== null && erro.status < 500
                    ? false
                    : tentativas < 1,
        },
    },
});

assinarSessao(() => {
    if (!obterSessao()) queryClient.clear();
});