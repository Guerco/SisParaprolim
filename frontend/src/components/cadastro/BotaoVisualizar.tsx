import { Link } from 'react-router';

export default function BotaoVisualizar({ para }: { para: string }) {
    return <Link to={para} className="botao botao-icone" aria-label="Visualizar" title="Visualizar">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" width="18" height="18">
            <path
                d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
            />
            <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
        </svg>
    </Link>;
}