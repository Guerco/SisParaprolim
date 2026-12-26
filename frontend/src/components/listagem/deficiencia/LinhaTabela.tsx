import type DeficienciaListagem from "../../../types/entidades/deficiencia/DeficienciaListagem";
import BotaoVisualizar from "../../cadastro/BotaoVisualizar";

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
            <BotaoVisualizar para={`/cadastro/deficiencias/${deficiencia.id}`} />
        </td>
    </tr>;
}