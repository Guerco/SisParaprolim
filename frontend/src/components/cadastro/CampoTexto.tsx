import type { HTMLInputTypeAttribute } from 'react';

interface CampoTextoProps {
    id: string;
    rotulo: string;
    valor: string;
    aoMudar: (valor: string) => void;
    tipo?: HTMLInputTypeAttribute;
    mascara?: (valor: string) => string;
    maxLength?: number;
    minLength?: number;
    obrigatorio?: boolean;
    desabilitado?: boolean;
    dica?: string;
    className?: string;
}

export default function CampoTexto(
    {
        id, rotulo, valor, aoMudar, tipo = 'text', mascara, maxLength, minLength,
        obrigatorio, desabilitado, dica, className = '',
    }: CampoTextoProps
) {
    return <div className={`filtro ${className}`}>
        <label className={`rotulo${obrigatorio ? ' obrigatorio' : ''}`} htmlFor={id}>
            {rotulo}
        </label>
        <input
            className="campo"
            id={id}
            name={id}
            type={tipo}
            maxLength={maxLength}
            minLength={minLength}
            required={obrigatorio}
            disabled={desabilitado}
            value={valor}
            onChange={(e) => aoMudar(mascara ? mascara(e.target.value) : e.target.value)}
        />
        {dica && <small className="dica" role="status">{dica}</small>}
    </div>;
}