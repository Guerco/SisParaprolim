import { excluirDeficiencia } from "../../../services/DeficienciaService";
import type DeficienciaListagem from "../../../types/entidades/deficiencia/DeficienciaListagem";
import BotaoVisualizar from "../../cadastro/BotaoVisualizar";
import BotaoExcluir from "../BotaoExcluir";

interface LinhaTabelaProps {
    deficiencia: DeficienciaListagem;
}

export default function LinhaTabela(
    { deficiencia }: LinhaTabelaProps
) {
    return <tr data-id={deficiencia.id}>
        <td><b>{deficiencia.id}</b></td>
        <td>{deficiencia.cid_10}</td>
        <td>{deficiencia.descricao_deficiencia}</td>
        <td>{deficiencia.tipo_deficiencia}</td>
        <td className="centro">
        <div className="acoes-linha">
            <BotaoVisualizar para={`/cadastro/deficiencias/${deficiencia.id}`} />
            <BotaoExcluir
                id={deficiencia.id}
                excluir={excluirDeficiencia}
                chaveLista={["deficiencias"]}
            />
        </div>
    </td>
    </tr>;
}