import { useQuery } from "@tanstack/react-query";
import { buscarEstatisticasGerais } from "../services/EstatisticaService";

export function useEstatisticasGerais() {
    return useQuery({
        queryKey: ["estatisticas-gerais"],
        queryFn: ({ signal }) => buscarEstatisticasGerais(signal),
        staleTime: 60 * 1000,
    });
}