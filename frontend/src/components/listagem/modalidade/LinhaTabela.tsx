import { excluirModalidade } from "../../../services/ModalidadeService";
import type ModalidadeListagem from "../../../types/entidades/modalidade/ModalidadeListagem";
import BotaoVisualizar from "../../cadastro/BotaoVisualizar";
import BotaoExcluir from "../BotaoExcluir";

interface LinhaTabelaProps {
    modalidade: ModalidadeListagem;
}

export default function LinhaTabela(
    { modalidade }: LinhaTabelaProps
) {
    return <tr data-id={modalidade.id}>
        <td><b>{modalidade.id}</b></td>
        <td>{modalidade.nome}</td>
        <td className="centro">
            <div className="acoes-linha">
                <BotaoVisualizar para={`/cadastro/modalidades/${modalidade.id}`} />
                <BotaoExcluir
                    id={modalidade.id}
                    excluir={excluirModalidade}
                    chaveLista={["modalidades"]}
                />
            </div>
        </td>
    </tr>;
}