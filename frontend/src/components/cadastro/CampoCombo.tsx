import { useId, useState, type ChangeEvent, type KeyboardEvent } from 'react';
import type Opcao from '../../types/Opcao';

interface CampoComboProps {
    id: string;
    rotulo: string;
    valor: string;
    opcoes?: Opcao[];
    carregando?: boolean;
    obrigatorio?: boolean;
    desabilitado?: boolean;
    className?: string;
    aoMudar: (valor: string) => void;
}

const normalizar = (t: string) =>
    t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export default function CampoCombo(
    {
        id, rotulo, valor, opcoes = [], carregando = false,
        obrigatorio, desabilitado, className = '', aoMudar,
    }: CampoComboProps
) {
    const idLista = useId();
    const [busca, setBusca] = useState<string | null>(null);
    const [aberto, setAberto] = useState(false);
    const [ativo, setAtivo] = useState(0);

    const selecionada = opcoes.find((o) => String(o.id) === valor);
    const texto = busca ?? selecionada?.rotulo ?? '';
    const filtradas = busca
        ? opcoes.filter((o) => normalizar(o.rotulo).includes(normalizar(busca)))
        : opcoes;

    function escolher(o: Opcao) {
        aoMudar(String(o.id));
        setBusca(null);
        setAberto(false);
    }

    function aoDigitar(e: ChangeEvent<HTMLInputElement>) {
        setBusca(e.target.value);
        setAberto(true);
        setAtivo(0);
        if (e.target.value === '' && valor) aoMudar(''); // apagar tudo limpa a seleção
    }

    function aoTeclar(e: KeyboardEvent<HTMLInputElement>) {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setAberto(true);
            setAtivo((i) => Math.min(i + 1, filtradas.length - 1));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setAtivo((i) => Math.max(i - 1, 0));
        } else if (e.key === 'Enter' && aberto) {
            e.preventDefault(); // não envia o formulário
            if (filtradas[ativo]) escolher(filtradas[ativo]);
        } else if (e.key === 'Escape') {
            setBusca(null);
            setAberto(false);
        }
    }

    return <div className={`filtro ${className}`}>
        <label className={`rotulo${obrigatorio ? ' obrigatorio' : ''}`} htmlFor={id}>
            {rotulo}
        </label>

        <div className="combo">
            <input
                className="campo"
                id={id}
                name={id}
                role="combobox"
                aria-expanded={aberto}
                aria-controls={idLista}
                aria-autocomplete="list"
                aria-activedescendant={aberto && filtradas[ativo] ? `${idLista}-${ativo}` : undefined}
                autoComplete="off"
                placeholder={carregando ? 'Carregando...' : 'Digite para buscar'}
                required={obrigatorio}
                disabled={carregando || desabilitado}
                value={texto}
                onChange={aoDigitar}
                onKeyDown={aoTeclar}
                onFocus={() => setAberto(true)}
                onBlur={() => { setBusca(null); setAberto(false); }}
            />

            {aberto && (
                <ul className="combo-lista" id={idLista} role="listbox">
                    {filtradas.length === 0 && <li className="combo-vazio">Nenhum resultado</li>}
                    {filtradas.map((o, i) => (
                        <li
                            key={o.id}
                            id={`${idLista}-${i}`}
                            role="option"
                            aria-selected={String(o.id) === valor}
                            className={`combo-opcao${i === ativo ? ' ativa' : ''}`}
                            ref={i === ativo ? (el) => el?.scrollIntoView({ block: 'nearest' }) : undefined}
                            onMouseDown={(e) => { e.preventDefault(); escolher(o); }}
                        >
                            {o.rotulo}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    </div>;
}