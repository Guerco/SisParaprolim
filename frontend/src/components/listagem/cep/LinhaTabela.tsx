import { useRef } from "react";
import { excluirCep } from "../../../services/CepService";
import type CepListagem from "../../../types/entidades/cep/CepListagem";
import { formatarCEP } from "../../../utils/formatadores";
import BotaoVisualizar from "../../cadastro/BotaoVisualizar";
import BotaoExcluir from "../BotaoExcluir";
import Acesso from "../../../auth/acesso";

interface LinhaTabelaProps {
    cep: CepListagem;
}

export default function LinhaTabela(
    { cep }: LinhaTabelaProps
) {
    const linhaRef = useRef<HTMLTableRowElement>(null);

    function abrirVisualizacao() {
        const link = linhaRef.current?.querySelector<HTMLAnchorElement>('a.botao-icone');
        link?.click();
    }

    return <tr
        ref={linhaRef}
        data-id={cep.id}
        title="Clique duas vezes para abrir"
        onDoubleClick={abrirVisualizacao}
    >
        <td><b>{cep.id}</b></td>
        <td>{formatarCEP(cep.cep)}</td>
        <td>{cep.logradouro}</td>
        <td>{cep.bairro}</td>
        <td>{cep.cidade}</td>
        <td>{cep.uf.toUpperCase()}</td>
        <td className="centro">
            <div className="acoes-linha">
                <BotaoVisualizar para={`/cadastro/ceps/${cep.id}`} />
                <Acesso pode="admin">
                    <BotaoExcluir
                        id={cep.id}
                        excluir={excluirCep}
                        chaveLista={["ceps"]}
                    />
                </Acesso>
            </div>
        </td>
    </tr>;
}