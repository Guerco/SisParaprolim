export type ItemMenu =
    | { descricao: string; rota: string; destaque?: boolean }
    | { descricao: string; subitens: ItemMenu[] };

export const ITENS_MENU: ItemMenu[] = [
    {
        descricao: 'Listagem',
        subitens: [
            { descricao: 'Atletas', rota: '/listagem/atletas', destaque: true },
            { descricao: 'Modalidades', rota: '/listagem/modalidades' },
            { descricao: 'Deficiências', rota: '/listagem/deficiencias' },
            { descricao: 'Tipos de Deficiência', rota: '/listagem/tipos-deficiencias' },
            { descricao: 'CEPs', rota: '/listagem/ceps' },
            { descricao: 'Usuários', rota: '/listagem/users' },
        ],
    },
    {
        descricao: 'Cadastro',
        subitens: [
            { descricao: 'Atleta', rota: '/cadastro/atletas', destaque: true },
            { descricao: 'CEP', rota: '/cadastro/ceps' },
            { descricao: 'Deficiência', rota: '/cadastro/deficiencias' },
            { descricao: 'Modalidade', rota: '/cadastro/modalidades' },
            { descricao: 'Tipo de Deficiência', rota: '/cadastro/tipos-deficiencias' },
            { descricao: 'Usuário', rota: '/cadastro/users' },
        ],
    },
];