import { useRef } from "react";
import { excluirModalidade } from "../../../services/ModalidadeService";
import type ModalidadeListagem from "../../../types/entidades/modalidade/ModalidadeListagem";
import BotaoVisualizar from "../../cadastro/BotaoVisualizar";
import BotaoExcluir from "../BotaoExcluir";
import Acesso from "../../../auth/acesso";

interface LinhaTabelaProps {
    modalidade: ModalidadeListagem;
}

export default function LinhaTabela(
    { modalidade }: LinhaTabelaProps
) {
    const linhaRef = useRef<HTMLTableRowElement>(null);

    function abrirVisualizacao() {
        const link = linhaRef.current?.querySelector<HTMLAnchorElement>('a.botao-icone');
        link?.click();
    }

    return <tr
        ref={linhaRef}
        data-id={modalidade.id}
        title="Clique duas vezes para abrir"
        onDoubleClick={abrirVisualizacao}
    >
        <td><b>{modalidade.id}</b></td>
        <td>{modalidade.nome}</td>
        <td className="centro">
            <div className="acoes-linha">
                <BotaoVisualizar para={`/cadastro/modalidades/${modalidade.id}`} />
                <Acesso pode="admin">
                    <BotaoExcluir
                        id={modalidade.id}
                        excluir={excluirModalidade}
                        chaveLista={["modalidades"]}
                    />
                </Acesso>
            </div>
        </td>
    </tr>;
}