import './Home.css';
import CartaoUsuario from './CartaoUsuario';
import BotaoAtletas from './BotaoAtletas';
import VisaoGeral from './VisaoGeral';
import { useEstatisticasGerais } from '../../hooks/UseEstatisticasGerais';

export default function Home() {
    const { data, isLoading } = useEstatisticasGerais();

    return <div className="home">
        <section className="home-esquerda">
            <h1 className="home-titulo">Gestão de Atletas: Paraprolim</h1>

            <CartaoUsuario />

            <div className="home-centro">
                <BotaoAtletas />
                <p className="home-legenda">
                    Visualização de atletas, geração de relatórios, com filtragem e ordenação
                </p>
            </div>
        </section>

        <div className="home-divisor" aria-hidden="true" />

        {data
            ? <VisaoGeral dados={data} />
            : <section className="visao-geral">
                <p className="carregando" role="status">
                    {isLoading ? 'Carregando...' : 'Não foi possível carregar a visão geral.'}
                </p>
            </section>
        }
    </div>;
}