interface CampoCheckProps {
    id: string;
    rotulo: string;
    texto: string;
    marcado: boolean;
    aoMudar: (marcado: boolean) => void;
    dica?: string;
}

export default function CampoCheck({ id, rotulo, texto, marcado, aoMudar, dica }: CampoCheckProps) {
    return <div className="filtro">
        <span className="rotulo">{rotulo}</span>
        <label className="opcao" htmlFor={id}>
            <input
                type="checkbox"
                id={id}
                checked={marcado}
                onChange={(e) => aoMudar(e.target.checked)}
            />
            {texto}
        </label>
        {dica && <small className="dica" role="status">{dica}</small>}
    </div>;
}