import type { Perfil } from '../../auth/sessao';

interface Base {
    descricao: string;
    pode?: Perfil; // nível mínimo; sem isso, todos veem
}

export type ItemMenu =
    | (Base & { rota: string; destaque?: boolean })
    | (Base & { subitens: ItemMenu[] });

export const ITENS_MENU: ItemMenu[] = [
    {
        descricao: 'Listagem',
        subitens: [
            { descricao: 'Atletas', rota: '/listagem/atletas', destaque: true, pode: 'professor' },
            { descricao: 'Modalidades', rota: '/listagem/modalidades', pode: 'cadastro' },
            { descricao: 'Deficiências', rota: '/listagem/deficiencias', pode: 'cadastro' },
            { descricao: 'Tipos de Deficiência', rota: '/listagem/tipos-deficiencias', pode: 'cadastro' },
            { descricao: 'CEPs', rota: '/listagem/ceps', pode: 'cadastro' },
            { descricao: 'Usuários', rota: '/listagem/users', pode: 'admin' },
        ],
    },
    {
        descricao: 'Cadastro',
        pode: 'cadastro',
        subitens: [
            { descricao: 'Atleta', rota: '/cadastro/atletas', destaque: true },
            { descricao: 'CEP', rota: '/cadastro/ceps' },
            { descricao: 'Deficiência', rota: '/cadastro/deficiencias' },
            { descricao: 'Modalidade', rota: '/cadastro/modalidades' },
            { descricao: 'Tipo de Deficiência', rota: '/cadastro/tipos-deficiencias' },
            { descricao: 'Usuário', rota: '/cadastro/users', pode: 'admin' },
        ],
    },
];

// Remove o que o perfil não alcança; grupo que fica vazio some também.
export function filtrarMenu(
    itens: ItemMenu[],
    pode: (nivel: Perfil) => boolean,
): ItemMenu[] {
    return itens.flatMap((item): ItemMenu[] => {
        if (item.pode && !pode(item.pode)) return [];
        if ('subitens' in item) {
            const subitens = filtrarMenu(item.subitens, pode);
            return subitens.length ? [{ ...item, subitens }] : [];
        }
        return [item];
    });
}