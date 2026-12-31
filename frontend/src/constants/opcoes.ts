import type Opcao from '../types/Opcao';

export const UFS: Opcao[] = [
    'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 'PA',
    'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO',
].map((uf) => ({ id: uf, rotulo: uf }));

export const SEXOS: Opcao[] = [
    { id: 'M', rotulo: 'Masculino' },
    { id: 'F', rotulo: 'Feminino' },
];

// confirmar os códigos aceitos pelo back
export const ESTADOS_CIVIS: Opcao[] = [
    { id: 'S', rotulo: 'Solteiro(a)' },
    { id: 'C', rotulo: 'Casado(a)' },
    { id: 'D', rotulo: 'Divorciado(a)' },
    { id: 'V', rotulo: 'Viúvo(a)' },
];

export const SIM_NAO: Opcao[] = [
    { id: 'true', rotulo: 'Sim' },
    { id: 'false', rotulo: 'Não' },
];

export const TIPOS_SANGUINEOS: Opcao[] = [
    { id: 'A+', rotulo: 'A+' },
    { id: 'A-', rotulo: 'A-' },
    { id: 'B+', rotulo: 'B+' },
    { id: 'B-', rotulo: 'B-' },
    { id: 'AB+', rotulo: 'AB+' },
    { id: 'AB-', rotulo: 'AB-' },
    { id: 'O+', rotulo: 'O+' },
    { id: 'O-', rotulo: 'O-' },
];