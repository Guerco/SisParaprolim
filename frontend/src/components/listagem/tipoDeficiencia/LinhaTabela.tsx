import { excluirTipoDeficiencia } from "../../../services/TipoDeficienciaService";
import type TipoDeficienciaListagem from "../../../types/entidades/tipoDeficiencia/TipoDeficienciaListagem";
import BotaoVisualizar from "../../cadastro/BotaoVisualizar";
import BotaoExcluir from "../BotaoExcluir";

interface LinhaTabelaProps {
    tipoDeficiencia: TipoDeficienciaListagem;
}

export default function LinhaTabela(
    { tipoDeficiencia }: LinhaTabelaProps
) {
    return <tr data-id={tipoDeficiencia.id}>
        <td><b>{tipoDeficiencia.id}</b></td>
        <td>{tipoDeficiencia.tipo}</td>
        <td>{tipoDeficiencia.descricao}</td>
        <td className="centro">
            <div className="acoes-linha">
                <BotaoVisualizar para={`/cadastro/tipos-deficiencias/${tipoDeficiencia.id}`} />
                <BotaoExcluir
                    id={tipoDeficiencia.id}
                    excluir={excluirTipoDeficiencia}
                    chaveLista={["tipos-deficiencias"]}
                />
            </div>
        </td>
    </tr>;
}