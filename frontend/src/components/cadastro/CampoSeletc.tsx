import type Opcao from '../../types/Opcao';

interface CampoSelectProps {
    id: string;
    rotulo: string;
    valor: string;
    opcoes?: Opcao[];
    carregando?: boolean;
    obrigatorio?: boolean;
    aoMudar: (valor: string) => void;
}

export default function CampoSelect(
    { id, rotulo, valor, opcoes = [], carregando = false, obrigatorio, aoMudar }: CampoSelectProps
) {
    return <div className="filtro">
        <label className="rotulo" htmlFor={id}>{rotulo}</label>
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