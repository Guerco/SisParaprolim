import './LinhaTabela.css';
import BotaoVisualizar from "../../cadastro/BotaoVisualizar";
import { useRef } from 'react';

import type AtletaListagem from "../../../types/entidades/atleta/AtletaListagem";
import {
    formatarBooleano,
    formatarCPF,
    formatarData,
    situacaoVencimento,
} from "../../../utils/formatadores";
import BotaoExcluir from '../BotaoExcluir';
import { excluirAtleta } from '../../../services/AtletaService';
import { usePode } from '../../../auth/usePode';
import Acesso from '../../../auth/Acesso';

const TITULO_VENCIMENTO = {
    vencido: "Atestado vencido",
    hoje: "Atestado vence hoje",
    "em-dia": "Atestado em dia",
} as const;

interface LinhaTabelaProps {
    atleta: AtletaListagem;
}

export default function LinhaTabela({ atleta }: LinhaTabelaProps) {
    const linhaRef = useRef<HTMLTableRowElement>(null);

    function abrirVisualizacao() {
        const link = linhaRef.current?.querySelector<HTMLAnchorElement>('a.botao-icone');
        link?.click();
    }

    function formatarDados(atleta: AtletaListagem) {
        return {
            id: atleta.id,
            num_cad: atleta.num_cad,
            nome: atleta.nome,
            cpf: formatarCPF(atleta.cpf),
            sexo: atleta.sexo,
            data_nascimento: formatarData(atleta.data_nascimento),
            data_vencimento_atestado: formatarData(
                atleta.data_vencimento_atestado
            ),
            esta_ativo: formatarBooleano(atleta.esta_ativo),
        };
    }

    const atletaFormatado = formatarDados(atleta);
    const situacao = situacaoVencimento(atleta.data_vencimento_atestado);

    const pode = usePode();
    const podeAbrir = pode('cadastro');


    return (
        <tr
            ref={linhaRef}
            data-id={atletaFormatado.id}
            title={podeAbrir ? "Clique duas vezes para abrir" : undefined}
            onDoubleClick={podeAbrir ? abrirVisualizacao : undefined}
        >
            <td><b>{atletaFormatado.num_cad}</b></td>
            <td>{atletaFormatado.nome}</td>
            <td>{atletaFormatado.cpf}</td>
            <td>{atletaFormatado.data_nascimento}</td>
            <td>
                <span
                    className={`vencimento ${situacao ?? ""}`}
                    title={situacao ? TITULO_VENCIMENTO[situacao] : undefined}
                >
                    {atletaFormatado.data_vencimento_atestado}
                </span>
            </td>
            <td className="centro">
                <span className={`sexo ${atleta.sexo}`}>
                    {atletaFormatado.sexo}
                </span>
            </td>
            <td className="centro">
                <span className={`ativo ${atleta.esta_ativo ? 'sim' : 'nao'}`}>
                    {atletaFormatado.esta_ativo}
                </span>
            </td>
            {podeAbrir && (
                <td className="centro">
                    <div className="acoes-linha">
                        <BotaoVisualizar para={`/cadastro/atletas/${atleta.id}`} />
                        <Acesso pode="admin">
                            <BotaoExcluir
                                id={atleta.id}
                                excluir={excluirAtleta}
                                     chaveLista={["atletas"]}
                            />
                        </Acesso>
                    </div>
                </td>
            )}
        </tr>
    );
}