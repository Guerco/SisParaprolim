import BotaoLimparFiltros from "../BotaoLimparFiltros";
import BotaoAplicarFiltros from "../BotaoAplicarFiltros";
import type Opcao from "../../../types/Opcao";

interface FiltrosProps {
    aberto: boolean;
    valorAtivo: string;
    aoMudarAtivo: (v: string) => void;
    valorSexo: string;
    aoMudarSexo: (v: string) => void;
    valorExpirado: boolean;
    aoMudarExpirado: (v: boolean) => void;
    valorModalidade: string;
    aoMudarModalidade: (v: string) => void;
    opcoesModalidades?: Opcao[];
    carregandoModalidades?: boolean;
    valorDeficiencia: string;
    aoMudarDeficiencia: (v: string) => void;
    opcoesDeficiencias?: Opcao[];
    carregandoDeficiencias?: boolean;
    aoAplicar: () => void;
    aoLimpar: () => void;
}

export default function Filtros(
    {
        aberto,
        valorAtivo,
        aoMudarAtivo,
        valorSexo,
        aoMudarSexo,
        valorExpirado,
        aoMudarExpirado,
        valorModalidade,
        aoMudarModalidade,
        opcoesModalidades = [],
        carregandoModalidades = false,
        valorDeficiencia,
        aoMudarDeficiencia,
        opcoesDeficiencias = [],
        carregandoDeficiencias = false,
        aoAplicar,
        aoLimpar
    }: FiltrosProps
) {
    return <section className="filtros" id="painel-filtros" hidden={!aberto}>
        <div className="filtro">
            <label className="rotulo" htmlFor="filtro-ativo">Ativo</label>
            <select
                className="campo"
                id="filtro-ativo"
                name="esta_ativo"
                value={valorAtivo}
                onChange={(e) => aoMudarAtivo(e.target.value)}
            >
                <option value="">—</option>
                <option value="true">Sim</option>
                <option value="false">Não</option>
            </select>
        </div>

        <div className="filtro">
            <label className="rotulo" htmlFor="filtro-sexo">Sexo</label>
            <select
                className="campo"
                id="filtro-sexo"
                name="sexo"
                value={valorSexo}
                onChange={(e) => aoMudarSexo(e.target.value)}
            >
                <option value="">—</option>
                <option value="F">Feminino</option>
                <option value="M">Masculino</option>
            </select>
        </div>

        <div className="filtro">
            <label className="rotulo" htmlFor="filtro-modalidade">Modalidade</label>
            <select
                className="campo"
                id="filtro-modalidade"
                name="modalidade_id"
                value={valorModalidade}
                disabled={carregandoModalidades}
                onChange={(e) => aoMudarModalidade(e.target.value)}
            >
                <option value="">{carregandoModalidades ? 'Carregando...' : '—'}</option>
                {opcoesModalidades.map((o) => (
                    <option key={o.id} value={o.id}>{o.rotulo}</option>
                ))}
            </select>
        </div>

        <div className="filtro">
            <label className="rotulo" htmlFor="filtro-deficiencia">Deficiência</label>
            <select
                className="campo"
                id="filtro-deficiencia"
                name="deficiencia_id"
                value={valorDeficiencia}
                disabled={carregandoDeficiencias}
                onChange={(e) => aoMudarDeficiencia(e.target.value)}
            >
                <option value="">{carregandoDeficiencias ? 'Carregando...' : '—'}</option>
                {opcoesDeficiencias.map((o) => (
                    <option key={o.id} value={o.id}>{o.rotulo}</option>
                ))}
            </select>
        </div>

        <div className="filtro">
            <span className="rotulo">Validade do Atestado</span>
            <label className="opcao">
                <input
                    type="checkbox"
                    name="data_vencimento_atestado_menor_que"
                    value="data_atual"
                    checked={valorExpirado}
                    onChange={(e) => aoMudarExpirado(e.target.checked)}
                />
                Expirado
            </label>
        </div>

        <div className="filtros-acoes">
            <BotaoLimparFiltros aoLimpar={aoLimpar} />
            <BotaoAplicarFiltros aoAplicar={aoAplicar} />
        </div>
    </section>;
}