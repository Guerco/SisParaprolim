import "@tanstack/react-query";
import type ErroApi from "../api/ErroApi";

declare module "@tanstack/react-query" {
    interface Register {
        defaultError: ErroApi;
        queryMeta: { silencioso?: boolean };
        mutationMeta: { silencioso?: boolean; sucesso?: string };
    }
}