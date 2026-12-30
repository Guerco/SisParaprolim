import BotaoLimparFiltros from "../BotaoLimparFiltros";
import BotaoAplicarFiltros from "../BotaoAplicarFiltros";

interface FiltrosProps {
    aberto: boolean;
    valorRole: string;
    aoMudarRole: (v: string) => void;
    aoAplicar: () => void;
    aoLimpar: () => void;
}

export default function Filtros(
    { aberto, valorRole, aoMudarRole, aoAplicar, aoLimpar }: FiltrosProps
) {
    return <section className="filtros" id="painel-filtros" hidden={!aberto}>
        <div className="filtro">
            <label className="rotulo" htmlFor="filtro-role">Nível de Acesso</label>
            <select
                className="campo"
                id="filtro-role"
                name="role"
                value={valorRole}
                onChange={(e) => aoMudarRole(e.target.value)}
            >
                <option value="">—</option>
                <option value="admin">Administrador</option>
                <option value="professor">Professor</option>
                <option value="cadastro">Cadastro</option>
            </select>
        </div>

        <div className="filtros-acoes">
            <BotaoLimparFiltros aoLimpar={aoLimpar} />
            <BotaoAplicarFiltros aoAplicar={aoAplicar} />
        </div>
    </section>;
}