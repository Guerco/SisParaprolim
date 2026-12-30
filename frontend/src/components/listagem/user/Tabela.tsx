import type UserListagem from "../../../types/entidades/user/UserListagem";
import LinhaTabela from "./LinhaTabela";

interface TabelaProps {
    users: UserListagem[];
    carregando: boolean;
}

const COLUNAS = 6;

export default function Tabela({ users, carregando }: TabelaProps) {
    return (
        <div className="tabela-container">
            <table className={`tabela${carregando || users.length === 0 ? ' tabela--estado' : ''}`}>
                <thead>
                    <tr>
                        <th scope="col">ID</th>
                        <th scope="col">Nome</th>
                        <th scope="col">Usuário</th>
                        <th scope="col">E-mail</th>
                        <th scope="col">Nível de Acesso</th>
                        <th scope="col" className="coluna-acoes" aria-label="Ações" />
                    </tr>
                </thead>
                <tbody>
                    {carregando ? (
                        <tr>
                            <td colSpan={COLUNAS}>
                                <p className="carregando" role="status">Carregando...</p>
                            </td>
                        </tr>
                    ) : users.length === 0 ? (
                        <tr>
                            <td colSpan={COLUNAS}>
                                <p className="vazio" role="status">Não há registros</p>
                            </td>
                        </tr>
                    ) : (
                        users.map((u) => <LinhaTabela key={u.id} user={u} />)
                    )}
                </tbody>
            </table>
        </div>
    );
}