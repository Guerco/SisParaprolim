import { useQuery } from "@tanstack/react-query";
import { buscarCep } from "../services/CepService";

export function useCepBusca(cepDigitos: string) {
    return useQuery({
        queryKey: ["ceps", "buscar", cepDigitos],
        queryFn: ({ signal }) => buscarCep(cepDigitos, signal),
        meta: { silencioso: true },
        enabled: cepDigitos.length === 8,
        retry: false,
        staleTime: 5 * 60 * 1000,
    });
}