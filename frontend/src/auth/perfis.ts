export const PERFIS: Record<string, { rotulo: string }> = {
    admin: { rotulo: 'Administrador' },
    professor: { rotulo: 'Professor' },
    cadastro: { rotulo: 'Cadastro' },
};

export const primeiroNome = (nome: string) => nome.trim().split(/\s+/)[0] || nome;