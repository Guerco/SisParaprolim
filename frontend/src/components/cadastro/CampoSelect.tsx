import type Opcao from '../../types/Opcao';

interface CampoSelectProps {
    id: string;
    rotulo: string;
    valor: string;
    opcoes?: Opcao[];
    carregando?: boolean;
    obrigatorio?: boolean;
    className?: string;
    aoMudar: (valor: string) => void;
}

export default function CampoSelect(
    { id, rotulo, valor, opcoes = [], carregando = false, obrigatorio, className = '', aoMudar }: CampoSelectProps
) {
    return <div className={`filtro ${className}`}>
        <label className={`rotulo${obrigatorio ? ' obrigatorio' : ''}`} htmlFor={id}>
            {rotulo}
        </label>
        <select
            className="campo"
            id={id}
            name={id}
            required={obrigatorio}
            disabled={carregando}
            value={valor}
            onChange={(e) => aoMudar(e.target.value)}
        >
            <option value="">{carregando ? 'Carregando...' : 'Selecione'}</option>
            {opcoes.map((o) => (
                <option key={o.id} value={o.id}>{o.rotulo}</option>
            ))}
        </select>
    </div>;
}