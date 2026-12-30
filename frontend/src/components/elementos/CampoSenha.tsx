import { useState } from 'react';
import './CampoSenha.css';

interface CampoSenhaProps {
    id: string;
    rotulo: string;
    valor: string;
    aoMudar: (valor: string) => void;
    maxLength?: number;
    minLength?: number;
    obrigatorio?: boolean;
    desabilitado?: boolean;
    dica?: string;
    className?: string;
}

export default function CampoSenha(
    {
        id, rotulo, valor, aoMudar, maxLength, minLength,
        obrigatorio, desabilitado, dica, className = '',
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
                maxLength={maxLength}
                minLength={minLength}
                required={obrigatorio}
                disabled={desabilitado}
                value={valor}
                onChange={(e) => aoMudar(e.target.value)}
            />
            <button
                type="button"
                className="botao-icone campo-senha-olho"
                aria-label={visivel ? 'Ocultar senha' : 'Mostrar senha'}
                title={visivel ? 'Ocultar senha' : 'Mostrar senha'}
                onClick={() => setVisivel((v) => !v)}
                tabIndex={-1}
            >
                {visivel ? (
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" width="18" height="18">
                        <path
                            d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinejoin="round"
                        />
                        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
                        <path
                            d="M4 4l16 16"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />
                    </svg>
                ) : (
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" width="18" height="18">
                        <path
                            d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinejoin="round"
                        />
                        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
                    </svg>
                )}
            </button>
        </div>

        {dica && <small className="dica" role="status">{dica}</small>}
    </div>;
}