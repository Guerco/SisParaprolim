import ListagemUser from "../../components/listagem/user/ListagemUser";
import { listarUsers } from "../../services/UserService";
import type { ParamsUserIndex } from "../../api/rotas";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useTitulo } from "../../hooks/useTitulo";

export default function UserListagemPage() {
    const [aplicado, setAplicado] = useState<ParamsUserIndex>({});

    const { data, isLoading } = useQuery({
        queryKey: ["users", aplicado],
        queryFn: ({ signal }) => listarUsers(aplicado, signal),
    });

    useTitulo("Listagem de Usuários");

    return data
        ? <ListagemUser
            paginacao={data}
            aplicado={aplicado}
            aoAplicar={setAplicado}
            carregando={isLoading}
        />
        : <p className="carregando" role="status">Carregando...</p>;
}