import { useQuery } from "@tanstack/react-query";
import { listarOpcoesModalidades } from "../services/ModalidadeService";

export function useModalidades() {
    return useQuery({
        queryKey: ["modalidades", "opcoes"],
        queryFn: listarOpcoesModalidades,
        staleTime: 5 * 60 * 1000,
    });
}