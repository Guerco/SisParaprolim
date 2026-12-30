import { useState } from 'react';

interface CampoSenhaProps {
    id: string;
    rotulo: string;
    valor: string;
    aoMudar: (valor: string) => void;
    obrigatorio?: boolean;
    desabilitado?: boolean;
    dica?: string;
    className?: string;
    autoComplete?: string;
}

export default function CampoSenha(
    {
        id, rotulo, valor, aoMudar, obrigatorio, desabilitado, dica,
        className = '', autoComplete = 'current-password',
    }: CampoSenhaProps
) {
    const [visivel, setVisivel] = useState(false);

    return <div className={`filtro ${className}`}>
        <label className={`rotulo${obrigatorio ? ' obrigatorio' : ''}`} htmlFor={id}>
            {rotulo}
        </label>
        <div className="campo-senha">
            <input
                className="campo"
                id={id}
                name={id}
                type={visivel ? 'text' : 'password'}
                required={obrigatorio}
                disabled={desabilitado}
                value={valor}
                autoComplete={autoComplete}
                onChange={(e) => aoMudar(e.target.value)}
            />
            <button
                type="button"
                className="campo-senha-botao"
                aria-label={visivel ? 'Ocultar senha' : 'Mostrar senha'}
                title={visivel ? 'Ocultar senha' : 'Mostrar senha'}
                disabled={desabilitado}
                onClick={() => setVisivel((v) => !v)}
            >
                {visivel ? (
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" width="18" height="18">
                        <path d="M3 3l18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        <path d="M10.6 10.6a2 2 0 002.8 2.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        <path d="M9.4 5.2A9.7 9.7 0 0112 5c5 0 8.5 4 9.5 7-.4 1.2-1.2 2.5-2.3 3.6M6.2 6.7C4.3 8 3 10.2 2.5 12c1 3 4.5 7 9.5 7 1.3 0 2.5-.2 3.6-.7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                ) : (
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" width="18" height="18">
                        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
                    </svg>
                )}
            </button>
        </div>
        {dica && <small className="dica" role="status">{dica}</small>}
    </div>;
}