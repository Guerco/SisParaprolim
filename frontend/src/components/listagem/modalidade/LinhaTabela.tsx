import type ModalidadeListagem from "../../../types/entidades/modalidade/ModalidadeListagem";
import BotaoVisualizar from "../../cadastro/BotaoVisualizar";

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
            <BotaoVisualizar para={`/cadastro/modalidades/${modalidade.id}`} />
        </td>
    </tr>;
}