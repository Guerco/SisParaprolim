import type AtletaListagem from "../../../types/entidades/atleta/AtletaListagem";
import LinhaTabela from "./LinhaTabela";
import BotaoExportar from "../BotaoExportar";
import { usePode } from "../../../auth/usePode";

interface TabelaProps {
    atletas: AtletaListagem[];
    carregando: boolean;
    aoExportar: () => void | Promise<void>;
    gerandoRelatorio?: boolean;
}

export default function Tabela(
    { atletas, carregando, aoExportar, gerandoRelatorio }: TabelaProps
) {
    const pode = usePode();
    const comAcoes = pode('cadastro');
    const colunas = comAcoes ? 8 : 7;

    return (
        <div className="tabela-container">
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
                                <p className="vazio" role="status">Não há registros</p>
                            </td>
                        </tr>
                    ) : (
                        atletas.map((a) => <LinhaTabela key={a.id} atleta={a} />)
                    )}
                </tbody>
            </table>

            {/* O botão fica dentro do container da tabela, flutuando no canto inferior direito visível */}
            {!carregando && atletas.length > 0 && (
                <BotaoExportar
                    aoClicar={aoExportar}
                    carregando={gerandoRelatorio}
                />
            )}
        </div>
    );
}