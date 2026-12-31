import { useRef } from "react";
import { excluirDeficiencia } from "../../../services/DeficienciaService";
import type DeficienciaListagem from "../../../types/entidades/deficiencia/DeficienciaListagem";
import BotaoVisualizar from "../../cadastro/BotaoVisualizar";
import BotaoExcluir from "../BotaoExcluir";
import Acesso from "../../../auth/Acesso";

interface LinhaTabelaProps {
    deficiencia: DeficienciaListagem;
}

export default function LinhaTabela(
    { deficiencia }: LinhaTabelaProps
) {
    const linhaRef = useRef<HTMLTableRowElement>(null);

    function abrirVisualizacao() {
        const link = linhaRef.current?.querySelector<HTMLAnchorElement>('a.botao-icone');
        link?.click();
    }

    return <tr
        ref={linhaRef}
        data-id={deficiencia.id}
        title="Clique duas vezes para abrir"
        onDoubleClick={abrirVisualizacao}
    >
        <td><b>{deficiencia.id}</b></td>
        <td>{deficiencia.cid_10}</td>
        <td>{deficiencia.descricao_deficiencia}</td>
        <td>{deficiencia.tipo_deficiencia}</td>
        <td className="centro">
            <div className="acoes-linha">
                <BotaoVisualizar para={`/cadastro/deficiencias/${deficiencia.id}`} />
                <Acesso pode="admin">
                    <BotaoExcluir
                        id={deficiencia.id}
                        excluir={excluirDeficiencia}
                        chaveLista={["deficiencias"]}
                    />
                </Acesso>
            </div>
        </td>
    </tr>;
}