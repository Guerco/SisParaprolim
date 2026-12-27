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

async function criarErro(res: Response): Promise<ErroApi> {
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
    if (status === 401 || status === 403) {
        return new ErroApi({ mensagem: "Sessão expirada ou sem permissão.", status, critico: true });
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

async function tratarResposta<T>(res: Response): Promise<T> {
    if (!res.ok) throw await criarErro(res);
    if (res.status === 204) return undefined as T;
    return res.json() as Promise<T>;
}

async function enviar<T>(url: string, init: RequestInit): Promise<T> {
    let res: Response;
    try {
        res = await fetch(url, init);
    } catch (e) {
        // cancelamento não é erro: quem chamou decide ignorar
        if (e instanceof DOMException && e.name === "AbortError") throw e;
        throw new ErroApi({
            mensagem: "Não foi possível conectar ao servidor. Verifique sua conexão.",
            status: null,
            critico: true,
        });
    }
    return tratarResposta<T>(res);
}

async function get<T>(caminho: string, params?: object, signal?: AbortSignal): Promise<T> {
    return enviar<T>(montarUrlComParams(caminho, params), {
        headers: { Accept: "application/json" },
        signal,
    });
}

async function post<T>(caminho: string, corpo?: unknown): Promise<T> {
    return enviar<T>(`${URL_BASE_API}${caminho}`, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: corpo !== undefined ? JSON.stringify(corpo) : undefined,
    });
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

export const http = { get, post, put, delete: del };