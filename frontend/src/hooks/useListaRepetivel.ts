import { useRef, useState } from 'react';

export type ItemLista<T> = T & { chave: number };

export function useListaRepetivel<T extends object>(
    novo: () => T,
    iniciais?: T[],
) {
    const proxima = useRef(0);
    const [itens, setItens] = useState<ItemLista<T>[]>(() =>
        (iniciais ?? []).map((item) => ({ ...item, chave: proxima.current++ })),
    );

    function adicionar() {
        const chave = proxima.current++;
        setItens((atual) => [...atual, { ...novo(), chave }]);
    }

    function remover(chave: number) {
        setItens((atual) => atual.filter((i) => i.chave !== chave));
    }

    function atualizar(chave: number, parcial: Partial<T>) {
        setItens((atual) =>
            atual.map((i) => (i.chave === chave ? { ...i, ...parcial } : i)),
        );
    }

    return { itens, adicionar, remover, atualizar };
}