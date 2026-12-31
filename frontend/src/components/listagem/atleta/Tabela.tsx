import type AtletaListagem from "../../../types/entidades/atleta/AtletaListagem";
import LinhaTabela from "./LinhaTabela";
import BotaoExportar from "../BotaoExportar";
import { usePode } from "../../../auth/usePode";
import { Link } from "react-router";
import type { ParamsAtletaIndex } from "../../../api/rotas";

interface TabelaProps {
    atletas: AtletaListagem[];
    carregando: boolean;
    aoExportar: () => void | Promise<void>;
    gerandoRelatorio?: boolean;
    aoImportar?: () => void;
    aplicado?: ParamsAtletaIndex;
}

export default function Tabela(
    { atletas, carregando, aoExportar, gerandoRelatorio, aoImportar, aplicado }: TabelaProps
) {
    const pode = usePode();
    const comAcoes = pode('cadastro');
    const colunas = comAcoes ? 8 : 7;

    const temFiltro = aplicado
        ? Boolean(
            aplicado.busca ||
            aplicado.esta_ativo !== undefined ||
            aplicado.sexo ||
            aplicado.modalidade_id !== undefined ||
            aplicado.deficiencia_id !== undefined ||
            aplicado.data_vencimento_atestado_menor_que
        )
        : false;

    const vaziaSemFiltro = !carregando && atletas.length === 0 && !temFiltro;

    return (
        <div className="tabela-container">
            {vaziaSemFiltro ? (
                <div className="empty-state">
                    <p className="empty-state-titulo">
                        Ainda não há registros, por onde começar:
                    </p>

                    {comAcoes && (
                        <div className="empty-state-acoes">
                            <Link to="/cadastro/atletas" className="empty-state-botao empty-state-botao--primario">
                                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                    <path d="M12 5v14M5 12h14"
                                        stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
                                </svg>
                                Adicionar
                            </Link>

                            {pode('admin') && aoImportar && (
                                <button
                                    type="button"
                                    className="empty-state-botao empty-state-botao--secundario"
                                    onClick={aoImportar}
                                >
                                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                        <path d="M12 16V4m0 0 4 4m-4-4-4 4M4 20h16"
                                            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    Importar
                                </button>
                            )}
                        </div>
                    )}
                </div>
            ) : (
                <table className={`tabela${carregando || atletas.length === 0 ? ' tabela--estado' : ''}`}>
                    <thead>
                        <tr>
                            <th scope="col">N. de Cadastro</th>
                            <th scope="col">Nome</th>
                            <th scope="col">CPF</th>
                            <th scope="col">Data Nascimento</th>
                            <th scope="col">Venc. Atestado</th>
                            <th scope="col">Sexo</th>
                            <th scope="col">Ativo</th>
                            {comAcoes && <th scope="col" className="coluna-acoes" aria-label="Ações" />}
                        </tr>
                    </thead>
                    <tbody>
                        {carregando ? (
                            <tr>
                                <td colSpan={colunas}>
                                    <p className="carregando" role="status">Carregando...</p>
                                </td>
                            </tr>
                        ) : atletas.length === 0 ? (
                            <tr>
                                <td colSpan={colunas}>
                                    <p className="vazio" role="status">
                                        {temFiltro
                                            ? 'Não há registros para os filtros aplicados.'
                                            : 'Não há registros'}
                                    </p>
                                </td>
                            </tr>
                        ) : (
                            atletas.map((a) => <LinhaTabela key={a.id} atleta={a} />)
                        )}
                    </tbody>
                </table>
            )}

            {!carregando && atletas.length > 0 && (
                <BotaoExportar
                    aoClicar={aoExportar}
                    carregando={gerandoRelatorio}
                />
            )}
        </div>
    );
}