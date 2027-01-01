interface OpcaoOrdenacao {
    campo: string,
    label: string,
    padrao?: boolean
}

export type Direcao = 'asc' | 'desc';

const IconeBusca = () => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="2.4" />
        <path d="M16 16l4.5 4.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
);

const IconeDirecao = () => (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 19V5M6 11l6-6 6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

interface GrupoBuscaProps {
    placeholderBusca: string;
    valorBusca: string;
    aoMudarBusca: (v: string) => void;
}

const GrupoBusca = (
    { placeholderBusca, valorBusca, aoMudarBusca }: GrupoBuscaProps
) => (
    <div className="busca grupo-unido">
        <input
            className="campo"
            type="search"
            name="busca"
            aria-label="Buscar"
            placeholder={placeholderBusca}
            title={placeholderBusca}
            value={valorBusca}
            onChange={(e) => aoMudarBusca(e.target.value)}
        />
        <button
            className="botao botao--primario"
            type="submit"
            title="Buscar"
            aria-label="Buscar"
        >
            <IconeBusca />
        </button>
    </div>
);

interface GrupoOrdenacaoProps {
    opcoesOrdenacao: OpcaoOrdenacao[],
    valor: string,
    aoMudarCampo: (campo: string) => void;
    direcao: Direcao,
    aoAlternarDirecao: () => void
}

const GrupoOrdenacao = (
    {
        opcoesOrdenacao,
        valor,
        aoMudarCampo,
        direcao,
        aoAlternarDirecao
    }: GrupoOrdenacaoProps
) => (
    <div className="ordenacao">
        <label htmlFor="ordenar">
            Ordenar por:
        </label>
        <div className="grupo-unido">
            <select
                className="campo"
                id="ordenar"
                name="ordenar"
                value={valor}
                onChange={(e) => aoMudarCampo(e.target.value)}
            >
                {opcoesOrdenacao.map((o) => <option key={o.campo} value={o.campo}>{o.label}</option>)}
            </select>
            <button
                className="botao botao--secundario botao-direcao"
                type="button"
                title="Alternar direção de ordenação"
                aria-label={`Ordem ${direcao === 'asc' ? 'crescente' : 'decrescente'}, clique para alternar`}
                data-direcao={direcao}
                onClick={aoAlternarDirecao}
            >
                <IconeDirecao />
            </button>
        </div>
    </div>
);

interface BuscaProps {
    busca?: {
        placeholder: string;
        valor: string;
        aoMudar: (v: string) => void;
    };
    ordenacao?: {
        opcoes: OpcaoOrdenacao[];
        valor: string;
        aoMudarCampo: (campo: string) => void;
        direcao: Direcao;
        aoAlternarDirecao: () => void;
    };
}
export default function Busca(
    {
        busca,
        ordenacao,
    }: BuscaProps
) {
    return <div className="barra-busca-controles">
        {busca && <GrupoBusca
            placeholderBusca={busca.placeholder}
            valorBusca={busca.valor}
            aoMudarBusca={busca.aoMudar}
        />}

        {ordenacao && <GrupoOrdenacao
            opcoesOrdenacao={ordenacao.opcoes}
            valor={ordenacao.valor}
            aoMudarCampo={ordenacao.aoMudarCampo}
            direcao={ordenacao.direcao}
            aoAlternarDirecao={ordenacao.aoAlternarDirecao}
        />}
    </div>;
}