// ─── Type base: todo params de endpoint estende este ───────────────
export interface ParamsQueryBase {
    por_pag?: number;
    page?: number;
    busca?: string;
    ordenar_por?: string;
    direcao?: "asc" | "desc";
    paginacao?: boolean;
}

// ─── Tipos de parâmetros por endpoint (documentação) ───────────────
export interface ParamsModalidadeIndex extends ParamsQueryBase {
    ordenar_por?: "id" | "nome";
}

export interface ParamsDeficienciaIndex extends ParamsQueryBase {
    ordenar_por?: "id" | "cid_10" | "descricao_deficiencia";
    tipo?: "DF" | "DA" | "DV" | "DI";
}

export interface ParamsCepIndex extends ParamsQueryBase {
    ordenar_por?: "id" | "cidade";
    uf?:
    | "AC" | "AL" | "AP" | "AM" | "BA" | "CE" | "DF" | "ES" | "GO"
    | "MA" | "MT" | "MS" | "MG" | "PA" | "PB" | "PR" | "PE" | "PI"
    | "RJ" | "RN" | "RS" | "RO" | "RR" | "SC" | "SP" | "SE" | "TO";
}

export interface ParamsAtletaIndex extends ParamsQueryBase {
    ordenar_por?: "num_cad" | "nome" | "data_nascimento" | "data_vencimento_atestado";
    esta_ativo?: boolean;
    sexo?: "M" | "F";
    data_vencimento_atestado_menor_que?: string;
    data_vencimento_atestado_inclusive?: boolean;
    modalidade_id?: number;
    deficiencia_id?: number;
}

export interface ParamsTipoDeficienciaIndex extends ParamsQueryBase {
    ordenar_por?: "id" | "tipo" | "descricao";
}

export interface ParamsUserIndex extends ParamsQueryBase {
    ordenar_por?: "id" | "name" | "user" | "email" | "role";
    role?: "admin" | "professor" | "cadastro";
}

// ─── Rotas (só caminho literal) ────────────────────────────────────
export const rotas = {
    modalidade: {
        index: "/modalidades",
        store: "/modalidades",
        opcoes: "/modalidades/opcoes",
        show: (id: string) => `/modalidades/${id}`,
        update: (id: string) => `/modalidades/${id}`,
        destroy: (id: number) => `/modalidades/${id}`,
    },
    deficiencia: {
        index: "/deficiencias",
        store: "/deficiencias",
        opcoes: "/deficiencias/opcoes",
        show: (id: string) => `/deficiencias/${id}`,
        update: (id: string) => `/deficiencias/${id}`,
        destroy: (id: number) => `/deficiencias/${id}`,
    },
    cep: {
        index: "/ceps",
        store: "/ceps",
        buscar: (cep: string) => `/ceps/buscar/${cep}`,
        show: (id: string) => `/ceps/${id}`,
        update: (id: string) => `/ceps/${id}`,
        destroy: (id: number) => `/ceps/${id}`,
    },
    atleta: {
        index: "/atletas",
        store: "/atletas",
        show: (id: string) => `/atletas/${id}`,
        update: (id: string) => `/atletas/${id}`,
        destroy: (id: number) => `/atletas/${id}`,
        importar: "/atletas/importar",
    },
    tipoDeficiencia: {
        index: "/tipos-deficiencias",
        store: "/tipos-deficiencias",
        opcoes: "/tipos-deficiencias/opcoes",
        show: (id: string) => `/tipos-deficiencias/${id}`,
        update: (id: string) => `/tipos-deficiencias/${id}`,
        destroy: (id: number) => `/tipos-deficiencias/${id}`,
    },
    user: {
        index: "/users",
        store: "/users",
        show: (id: string) => `/users/${id}`,
        update: (id: string) => `/users/${id}`,
        destroy: (id: number) => `/users/${id}`,
    },
    auth: {
        login: "/login",
        logout: "/logout",
    },
    estatistica: {
        gerais: "/estatisticas-gerais",
    },
} as const;