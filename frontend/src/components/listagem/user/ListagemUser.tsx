import '../Listagem.css';

import Busca, { type Direcao } from '../Busca';
import BotaoExibirFiltros from '../BotaoExibirFiltros';
import Filtros from './Filtros';
import Tabela from './Tabela';
import Paginacao from '../Paginacao';
import CabecalhoPagina from '../../layout/CabecalhoPagina';

import type PaginacaoResposta from '../../../types/PaginacaoResposta';
import type UserListagem from '../../../types/entidades/user/UserListagem';
import { useState } from 'react';
import type { ParamsUserIndex } from '../../../api/rotas';

const PLACEHOLDER_BUSCA = "Buscar por Nome, Usuário ou E-mail";
const OPCOES_ORDENACAO = [
    { campo: 'id', label: 'ID', padrao: true },
    { campo: 'name', label: 'Nome' },
    { campo: 'user', label: 'Usuário' },
    { campo: 'email', label: 'E-mail' },
    { campo: 'role', label: 'Nível de Acesso' },
];

interface ListagemUserProps {
    paginacao: PaginacaoResposta<UserListagem>;
    aplicado: ParamsUserIndex;
    aoAplicar: (novo: ParamsUserIndex) => void;
    carregando: boolean;
}

export default function ListagemUser(
    { paginacao, aplicado, aoAplicar, carregando }: ListagemUserProps
) {
    const [filtrosAbertos, setFiltrosAbertos] = useState(false);
    function alternarFiltros() {
        setFiltrosAbertos((aberto) => !aberto);
    }

    type CampoOrdenacao = NonNullable<ParamsUserIndex["ordenar_por"]>;

    const direcao: Direcao = aplicado.direcao ?? 'asc';
    const campoOrdenacao = (aplicado.ordenar_por
        ?? OPCOES_ORDENACAO.find((o) => o.padrao)?.campo
        ?? OPCOES_ORDENACAO[0].campo) as CampoOrdenacao;

    function aplicarOrdenacao(ordenar_por: CampoOrdenacao, direcao: Direcao) {
        aoAplicar({ ...aplicado, ordenar_por, direcao, page: 1 });
    }
    function aoMudarCampoOrdenacao(campo: string) {
        aplicarOrdenacao(campo as CampoOrdenacao, 'asc');
    }
    function alternarOrdenacao() {
        aplicarOrdenacao(campoOrdenacao, direcao === 'asc' ? 'desc' : 'asc');
    }

    const [esbocoBusca, setEsbocoBusca] = useState(aplicado.busca ?? '');
    function aplicarBusca() {
        aoAplicar({ ...aplicado, busca: esbocoBusca || undefined, page: 1 });
    }

    const [esbocoRole, setEsbocoRole] = useState(aplicado.role ?? '');
    function aplicarFiltros() {
        aoAplicar({
            ...aplicado,
            role: (esbocoRole || undefined) as ParamsUserIndex['role'],
            page: 1,
        });
        setFiltrosAbertos(false);
    }
    function limparFiltros() {
        setEsbocoRole('');
    }

    function aoMudarPagina(pagina: number) {
        aoAplicar({ ...aplicado, page: pagina });
    }
    function aoMudarPorPagina(porPagina: number) {
        aoAplicar({ ...aplicado, por_pag: porPagina, page: 1 });
    }

    return <div className="container-listagem">
        <CabecalhoPagina
            titulo="Listagem de Usuários"
            acao={{ rotulo: 'Novo', para: '/cadastro/users' }}
        />

        <div className="painel-listagem">
            <form
                className="form-listagem"
                onSubmit={(e) => { e.preventDefault(); aplicarBusca(); }}
            >
                <section className="barra-busca">
                    <Busca
                        busca={{
                            placeholder: PLACEHOLDER_BUSCA,
                            valor: esbocoBusca,
                            aoMudar: setEsbocoBusca,
                        }}
                        ordenacao={{
                            opcoes: OPCOES_ORDENACAO,
                            valor: campoOrdenacao,
                            aoMudarCampo: aoMudarCampoOrdenacao,
                            direcao,
                            aoAlternarDirecao: alternarOrdenacao,
                        }}
                    />

                    <BotaoExibirFiltros
                        aberto={filtrosAbertos}
                        aoAlternar={alternarFiltros}
                    />
                </section>

                <Filtros
                    aberto={filtrosAbertos}
                    valorRole={esbocoRole}
                    aoMudarRole={setEsbocoRole}
                    aoAplicar={aplicarFiltros}
                    aoLimpar={limparFiltros}
                />
            </form>

            <Tabela users={paginacao.data} carregando={carregando} />

            <Paginacao
                meta={paginacao.meta}
                aoMudarPagina={aoMudarPagina}
                aoMudarPorPagina={aoMudarPorPagina}
            />
        </div>
    </div>;
}