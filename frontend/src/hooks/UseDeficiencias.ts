import { useQuery } from "@tanstack/react-query";
import { listarOpcoesDeficiencias } from "../services/DeficienciaService";

export function useDeficiencias() {
    return useQuery({
        queryKey: ["deficiencias", "opcoes"],
        queryFn: listarOpcoesDeficiencias,
        staleTime: 5 * 60 * 1000,
    });
}