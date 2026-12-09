import type { ReactNode } from 'react';

interface ListaRepetivelProps<T extends { chave: number }> {
    titulo: string;
    rotuloAdicionar: string;
    vazio: string;
    itens: T[];
    aoAdicionar: () => void;
    aoRemover: (chave: number) => void;
    children: (item: T) => ReactNode;
}

export default function ListaRepetivel<T extends { chave: number }>(
    { titulo, rotuloAdicionar, vazio, itens, aoAdicionar, aoRemover, children }: ListaRepetivelProps<T>
) {
    return <section className="secao">
        <div className="secao-titulo secao-topo">
            <h3>{titulo}</h3>
            <button type="button" className="botao" onClick={aoAdicionar}>
                + {rotuloAdicionar}
            </button>
        </div>

        {itens.length === 0 && <p className="lista-vazia">{vazio}</p>}

        {itens.map((item) => (
            <div className="linha-repetivel" key={item.chave}>
                <div className="linha-campos">{children(item)}</div>

                <button
                    type="button"
                    className="botao botao-remover"
                    aria-label="Remover"
                    title="Remover"
                    onClick={() => aoRemover(item.chave)}
                >
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" width="18" height="18">
                        <path
                            d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </button>
            </div>
        ))}
    </section>;
}