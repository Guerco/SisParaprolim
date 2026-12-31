import { useRef } from "react";
import { excluirTipoDeficiencia } from "../../../services/TipoDeficienciaService";
import type TipoDeficienciaListagem from "../../../types/entidades/tipoDeficiencia/TipoDeficienciaListagem";
import BotaoVisualizar from "../../cadastro/BotaoVisualizar";
import BotaoExcluir from "../BotaoExcluir";
import Acesso from "../../../auth/acesso";

interface LinhaTabelaProps {
    tipoDeficiencia: TipoDeficienciaListagem;
}

export default function LinhaTabela(
    { tipoDeficiencia }: LinhaTabelaProps
) {
    const linhaRef = useRef<HTMLTableRowElement>(null);

    function abrirVisualizacao() {
        const link = linhaRef.current?.querySelector<HTMLAnchorElement>('a.botao-icone');
        link?.click();
    }

    return <tr
        ref={linhaRef}
        data-id={tipoDeficiencia.id}
        title="Clique duas vezes para abrir"
        onDoubleClick={abrirVisualizacao}
    >
        <td><b>{tipoDeficiencia.id}</b></td>
        <td>{tipoDeficiencia.tipo}</td>
        <td>{tipoDeficiencia.descricao}</td>
        <td className="centro">
            <div className="acoes-linha">
                <BotaoVisualizar para={`/cadastro/tipos-deficiencias/${tipoDeficiencia.id}`} />
                <Acesso pode="admin">
                    <BotaoExcluir
                        id={tipoDeficiencia.id}
                        excluir={excluirTipoDeficiencia}
                        chaveLista={["tipos-deficiencias"]}
                    />
                </Acesso>
            </div>
        </td>
    </tr>;
}