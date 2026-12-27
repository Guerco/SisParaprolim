import './Notificacoes.css';
import { useCallback, useEffect, useRef, useSyncExternalStore, type MouseEvent } from 'react';
import { DURACAO, assinar, fechar, obterNotificacoes, type Notificacao } from './store';

function Item({ item }: { item: Notificacao }) {
    const timer = useRef<number | undefined>(undefined);
    const duracao = DURACAO[item.tipo];

    const parar = useCallback(() => window.clearTimeout(timer.current), []);

    const iniciar = useCallback(() => {
        if (duracao === null) return;
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => fechar(item.id), duracao);
    }, [duracao, item.id]);

    useEffect(() => {
        iniciar();
        return parar;
    }, [iniciar, parar]);

    // botão do meio: mousedown bloqueia o autoscroll, auxclick fecha
    function aoPressionar(e: MouseEvent) {
        if (e.button === 1) e.preventDefault();
    }

    function aoCliqueAuxiliar(e: MouseEvent) {
        if (e.button === 1) fechar(item.id);
    }

    return <article
        className={`notificacao notificacao--${item.tipo}`}
        onMouseEnter={parar}  // pausa o timer enquanto o mouse está em cima
        onMouseLeave={iniciar}
        onMouseDown={aoPressionar}
        onAuxClick={aoCliqueAuxiliar}
    >
        <p className="notificacao-texto">{item.mensagem}</p>
        <button
            type="button"
            className="notificacao-fechar"
            aria-label="Fechar"
            onClick={() => fechar(item.id)}
        >
            ✕
        </button>
    </article>;
}

export default function Notificacoes() {
    const lista = useSyncExternalStore(assinar, obterNotificacoes);

    return <div className="notificacoes">
        {lista.map((n) => <Item key={n.id} item={n} />)}
    </div>;
}