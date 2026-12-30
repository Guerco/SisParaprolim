import './LinhaTabela.css';
import { formatarRole } from '../../../utils/formatadores';
import type UserListagem from "../../../types/entidades/user/UserListagem";
import BotaoVisualizar from '../../cadastro/BotaoVisualizar';
import BotaoExcluir from '../BotaoExcluir';
import { excluirUser } from '../../../services/UserService';
import { useRef } from 'react';

interface LinhaTabelaProps {
    user: UserListagem;
}

export default function LinhaTabela({ user }: LinhaTabelaProps) {
    const linhaRef = useRef<HTMLTableRowElement>(null);

    function abrirVisualizacao() {
        const link = linhaRef.current?.querySelector<HTMLAnchorElement>('a.botao-icone');
        link?.click();
    }

    return (
        <tr
            ref={linhaRef}
            data-id={user.id}
            title="Clique duas vezes para abrir"
            onDoubleClick={abrirVisualizacao}
        >
            <td><b>{user.id}</b></td>
            <td>{user.name}</td>
            <td>{user.user}</td>
            <td>{user.email ?? '—'}</td>
            <td className="centro">
                <span className={`role role--${user.role}`}>
                    {formatarRole(user.role)}
                </span>
            </td>
            <td className="centro">
                <div className="acoes-linha">
                    <BotaoVisualizar para={`/cadastro/users/${user.id}`} />
                    <BotaoExcluir
                        id={user.id}
                        excluir={excluirUser}
                        chaveLista={["users"]}
                    />
                </div>
            </td>
        </tr>
    );
}