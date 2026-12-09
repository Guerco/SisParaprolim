import { useQuery } from "@tanstack/react-query";
import { listarOpcoesTiposDeficiencia } from "../services/TipoDeficienciaService";

export function useTiposDeficiencia() {
    return useQuery({
        queryKey: ["tipos-deficiencias", "opcoes"],
        queryFn: listarOpcoesTiposDeficiencia,
        staleTime: 5 * 60 * 1000,
    });
}