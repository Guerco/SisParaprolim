import Home from '../components/home/Home';
import { useTitulo } from '../hooks/useTitulo';

export default function HomePage() {
    useTitulo('Início - Paraprolim');
    return <Home />;
}