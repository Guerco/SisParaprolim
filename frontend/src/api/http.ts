import { limparSessao, obterToken } from "../auth/sessao";
import ErroApi, { type CamposErro } from "./ErroApi";

const URL_BASE_API = import.meta.env.VITE_API_URL ?? "/api";

function montarUrlComParams(caminho: string, params?: object): string {
    const url = `${URL_BASE_API}${caminho}`;
    if (!params) return url;

    const search = new URLSearchParams();

    for (const [chave, valor] of Object.entries(params)) {
        if (valor === undefined || valor === null || valor === "") continue;
        search.append(chave, String(valor));
    }

    const qs = search.toString();
    return qs ? `${url}?${qs}` : url;
}

interface CorpoErro {
    message?: string;
    errors?: CamposErro;
}

async function criarErro(res: Response, publico: boolean): Promise<ErroApi> {
    // nem todo erro vem em JSON (ex.: 502 do proxy do Vite, sem corpo)
    const corpo: CorpoErro | null = await res.json().catch(() => null);
    const status = res.status;

    if (status === 422) {
        const campos = corpo?.errors;
        const primeira = campos ? Object.values(campos).flat()[0] : undefined;
        return new ErroApi({
            mensagem: primeira ?? corpo?.message ?? "Dados inválidos.",
            status,
            campos,
        });
    }

    // contextuais: usam a mensagem do back
    if (status === 409) {
        return new ErroApi({
            mensagem: corpo?.message ?? "Operação não permitida: o registro possui vínculos.",
            status,
        });
    }

    // gerais: mensagem do front
    if (status === 401) {
        // login: credencial inválida, com a mensagem do back
        if (publico) {
            return new ErroApi({ mensagem: corpo?.message ?? "Credenciais inválidas.", status });
        }
        // qualquer outro 401: sessão caiu; o guarda de rotas leva ao /login
        limparSessao();
        return new ErroApi({ mensagem: "Sessão expirada. Faça login novamente.", status, critico: true });
    }
    if (status === 403) {
        return new ErroApi({ mensagem: "Você não tem permissão para esta ação.", status });
    }
    if (status === 404) {
        return new ErroApi({ mensagem: "Registro não encontrado.", status });
    }
    if (status === 502 || status === 503 || status === 504) {
        return new ErroApi({ mensagem: "Servidor indisponível. Tente novamente em instantes.", status, critico: true });
    }
    if (status >= 500) {
        return new ErroApi({ mensagem: "Erro interno do servidor. Tente novamente.", status });
    }

    return new ErroApi({ mensagem: `Erro inesperado (${status}).`, status });
}

async function tratarResposta<T>(res: Response, publico: boolean): Promise<T> {
    if (!res.ok) throw await criarErro(res, publico);
    if (res.status === 204) return undefined as T;
    return res.json() as Promise<T>;
}

// publico: sem Bearer, e 401 significa credencial inválida (só o login)
async function enviar<T>(url: string, init: RequestInit, publico = false): Promise<T> {
    const token = publico ? null : obterToken();
    const headers: Record<string, string> = {
        ...(init.headers as Record<string, string>),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };

    let res: Response;
    try {
        res = await fetch(url, { ...init, headers });
    } catch (e) {
        if (e instanceof DOMException && e.name === "AbortError") throw e;
        throw new ErroApi({
            mensagem: "Não foi possível conectar ao servidor. Verifique sua conexão.",
            status: null,
            critico: true,
        });
    }
    return tratarResposta<T>(res, publico);
}

async function get<T>(caminho: string, params?: object, signal?: AbortSignal): Promise<T> {
    return enviar<T>(montarUrlComParams(caminho, params), {
        headers: { Accept: "application/json" },
        signal,
    });
}

async function post<T>(caminho: string, corpo?: unknown, opcoes?: { publico?: boolean }): Promise<T> {
    return enviar<T>(`${URL_BASE_API}${caminho}`, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: corpo !== undefined ? JSON.stringify(corpo) : undefined,
    }, opcoes?.publico);
}

async function put<T>(caminho: string, corpo?: unknown): Promise<T> {
    return enviar<T>(`${URL_BASE_API}${caminho}`, {
        method: "PUT",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: corpo !== undefined ? JSON.stringify(corpo) : undefined,
    });
}

async function del<T>(caminho: string): Promise<T> {
    return enviar<T>(`${URL_BASE_API}${caminho}`, {
        method: "DELETE",
        headers: { Accept: "application/json" },
    });
}

async function postMultipart<T>(caminho: string, form: FormData): Promise<T> {
    return enviar<T>(`${URL_BASE_API}${caminho}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: form,
    });
}

export const http = { get, post, put, delete: del, postMultipart };