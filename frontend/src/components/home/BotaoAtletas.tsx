import { useNavigate } from 'react-router';
import iconeAtleta from '../../assets/icone-atleta.png';

export default function BotaoAtletas() {
    const navegar = useNavigate();

    return <button
        type="button"
        className="botao-atletas"
        onClick={() => navegar('/listagem/atletas')}
    >
        <img src={iconeAtleta} alt="" aria-hidden="true" />
        Atletas
    </button>;
}