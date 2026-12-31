import ListagemAtleta from "../../components/listagem/atleta/ListagemAtleta";
import { listarAtletas } from "../../services/AtletaService";
import type { ParamsAtletaIndex } from "../../api/rotas";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useSearchParams } from "react-router";
import { useTitulo } from "../../hooks/useTitulo";

function paramsDaUrl(searchParams: URLSearchParams): ParamsAtletaIndex {
    const params: ParamsAtletaIndex = {};

    const ativo = searchParams.get("esta_ativo");
    if (ativo === "true" || ativo === "false") {
        params.esta_ativo = ativo === "true";
    }

    const sexo = searchParams.get("sexo");
    if (sexo === "M" || sexo === "F") {
        params.sexo = sexo;
    }

    if (searchParams.get("atestado_vencido") === "true") {
        params.data_vencimento_atestado_menor_que = "data_atual";
        params.data_vencimento_atestado_inclusive = true;
    }

    const modalidade = searchParams.get("modalidade_id");
    if (modalidade && !Number.isNaN(Number(modalidade))) {
        params.modalidade_id = Number(modalidade);
    }

    const deficiencia = searchParams.get("deficiencia_id");
    if (deficiencia && !Number.isNaN(Number(deficiencia))) {
        params.deficiencia_id = Number(deficiencia);
    }

    return params;
}

export default function AtletaListagemPage() {
    const [searchParams] = useSearchParams();
    const [aplicado, setAplicado] = useState<ParamsAtletaIndex>(() =>
        paramsDaUrl(searchParams)
    );

    const { data, isLoading } = useQuery({
        queryKey: ["atletas", aplicado],
        queryFn: ({ signal }) => listarAtletas(aplicado, signal),
    });

    useTitulo("Listagem de Atletas");

    return data
        ? <ListagemAtleta
            paginacao={data}
            aplicado={aplicado}
            aoAplicar={setAplicado}
            carregando={isLoading}
        />
        : <p className="carregando" role="status">Carregando...</p>;
}