import './LinhaTabela.css';
import { formatarRole } from '../../../utils/formatadores';
import type UserListagem from "../../../types/entidades/user/UserListagem";

interface LinhaTabelaProps {
    user: UserListagem;
}

export default function LinhaTabela({ user }: LinhaTabelaProps) {
    return (
        <tr data-id={user.id}>
            <td><b>{user.id}</b></td>
            <td>{user.name}</td>
            <td>{user.user}</td>
            <td>{user.email ?? '—'}</td>
            <td className="centro">
                <span className={`role role--${user.role}`}>
                    {formatarRole(user.role)}
                </span>
            </td>
        </tr>
    );
}