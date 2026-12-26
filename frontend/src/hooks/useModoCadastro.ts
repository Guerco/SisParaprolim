import { useState } from 'react';

export interface ModoCadastro {
    existente: boolean;      // true quando a URL tem :id
    editando: boolean;
    somenteLeitura: boolean; // existente e ainda não clicou em Editar
    editar: () => void;
}

export function useModoCadastro(id?: string): ModoCadastro {
    const existente = id !== undefined;
    const [editando, setEditando] = useState(false);

    return {
        existente,
        editando,
        somenteLeitura: existente && !editando,
        editar: () => setEditando(true),
    };
}