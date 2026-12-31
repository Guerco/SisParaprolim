export type CorIndicador = 'total' | 'ativo' | 'inativo' | 'expirado' | 'modalidade';

interface CartaoIndicadorProps {
    cor: CorIndicador;
    rotulo: string;
    valor: number;
    formato?: 'grande' | 'linha' | 'centro';
    clicavel?: boolean;
    aoClicar?: () => void;
    className?: string;
}

export default function CartaoIndicador(
    { cor, rotulo, valor, formato = 'linha', clicavel = false, aoClicar, className = '' }: CartaoIndicadorProps
) {
    const classes = `indicador indicador--${cor} indicador--${formato} ${className}`;

    const conteudo = <>
        {clicavel && (
            <svg className="indicador-seta" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        )}
        <span className="indicador-rotulo">{rotulo}</span>
        <span className="indicador-valor">{valor}</span>
    </>;

    return clicavel
        ? <button type="button" className={classes} onClick={aoClicar}>{conteudo}</button>
        : <div className={classes}>{conteudo}</div>;
}