export const soDigitos = (v: string) => v.replace(/\D/g, '');

function aplicar(valor: string, padrao: string) {
    const d = soDigitos(valor);
    let saida = '';
    let i = 0;
    for (const c of padrao) {
        if (i >= d.length) break;
        saida += c === '#' ? d[i++] : c;
    }
    return saida;
}

export const mascaraCpf = (v: string) => aplicar(v, '###.###.###-##');
export const mascaraCep = (v: string) => aplicar(v, '#####-###');
export const mascaraNis = (v: string) => aplicar(v, '###.#####.##-#');
export const mascaraTelefone = (v: string) =>
    aplicar(v, soDigitos(v).length > 10 ? '(##) #####-####' : '(##) ####-####');