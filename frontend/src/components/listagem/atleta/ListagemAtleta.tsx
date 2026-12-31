import '../Listagem.css';

import Busca, { type Direcao } from '../Busca';
import BotaoExibirFiltros from '../BotaoExibirFiltros';
import Filtros from './Filtros';
import Tabela from './Tabela';
import Paginacao from '../Paginacao';

import type PaginacaoResposta from '../../../types/PaginacaoResposta';
import type AtletaListagem from '../../../types/entidades/atleta/AtletaListagem';
import { useState } from 'react';
import type { ParamsAtletaIndex } from '../../../api/rotas';
import ModalExportar from '../ModalExportar';
import { listarTodosAtletas } from '../../../services/AtletaService';
import CabecalhoPagina from '../../layout/CabecalhoPagina';
import { usePode } from '../../../auth/usePode';
import { useModalidades } from '../../../hooks/UseModalidades';
import { useDeficiencias } from '../../../hooks/UseDeficiencias';
import ModalImportar from '../ModalImportar';

const PLACEHOLDER_BUSCA = "Buscar por Nome, CPF ou Número Cadastro";
const OPCOES_ORDENACAO = [
    { campo: 'num_cad', label: 'Número Cadastro', padrao: true },
    { campo: 'nome', label: 'Nome' },
    { campo: 'data_nascimento', label: 'Data de Nascimento' },
    { campo: 'data_vencimento_atestado', label: 'Vencimento Atestado' },
];

interface ListagemAtletaProps {
    paginacao: PaginacaoResposta<AtletaListagem>;
    aplicado: ParamsAtletaIndex;
    aoAplicar: (novo: ParamsAtletaIndex) => void;
    carregando: boolean;
}

export default function ListagemAtleta(
    {
        paginacao,
        aplicado,
        aoAplicar,
        carregando
    }: ListagemAtletaProps
) {
    const [filtrosAbertos, setFiltrosAbertos] = useState(false);
    function alternarFiltros() {
        setFiltrosAbertos((aberto) => !aberto);
    }

    const { data: opcoesModalidades, isLoading: carregandoModalidades } = useModalidades();
    const { data: opcoesDeficiencias, isLoading: carregandoDeficiencias } = useDeficiencias();

    type CampoOrdenacao = NonNullable<ParamsAtletaIndex["ordenar_por"]>;

    const direcao: Direcao = aplicado.direcao ?? 'asc';
    const campoOrdenacao = (aplicado.ordenar_por
        ?? OPCOES_ORDENACAO.find((o) => o.padrao)?.campo
        ?? OPCOES_ORDENACAO[0].campo) as CampoOrdenacao;
    function aplicarOrdenacao(ordenar_por: CampoOrdenacao, direcao: Direcao) {
        aoAplicar({
            ...aplicado,
            ordenar_por,
            direcao,
            page: 1,
        });
    }

    function aoMudarCampoOrdenacao(campo: string) {
        aplicarOrdenacao(campo as CampoOrdenacao, 'asc');
    }

    function alternarOrdenacao() {
        aplicarOrdenacao(campoOrdenacao, direcao === 'asc' ? 'desc' : 'asc');
    }

    const [esbocoBusca, setEsbocoBusca] = useState(aplicado.busca ?? '');
    function aplicarBusca() {
        aoAplicar({
            ...aplicado,
            busca: esbocoBusca || undefined,
            page: 1
        });
    }

    const [esbocoAtivo, setEsbocoAtivo] = useState(
        aplicado.esta_ativo === undefined ? '' : String(aplicado.esta_ativo)
    );
    const [esbocoSexo, setEsbocoSexo] = useState(aplicado.sexo ?? '');
    const [esbocoExpirado, setEsbocoExpirado] = useState(
        aplicado.data_vencimento_atestado_menor_que !== undefined
    );
    const [esbocoModalidade, setEsbocoModalidade] = useState(
        aplicado.modalidade_id === undefined ? '' : String(aplicado.modalidade_id)
    );

    const [esbocoDeficiencia, setEsbocoDeficiencia] = useState(
        aplicado.deficiencia_id === undefined ? '' : String(aplicado.deficiencia_id)
    );

    function aplicarFiltros() {
        aoAplicar({
            ...aplicado,
            esta_ativo: esbocoAtivo === ''
                ? undefined
                : esbocoAtivo === 'true',
            sexo: (esbocoSexo || undefined) as ParamsAtletaIndex['sexo'],
            data_vencimento_atestado_menor_que: esbocoExpirado ? 'data_atual' : undefined,
            data_vencimento_atestado_inclusive: esbocoExpirado ? true : undefined,
            modalidade_id: esbocoModalidade ? Number(esbocoModalidade) : undefined,
            deficiencia_id: esbocoDeficiencia ? Number(esbocoDeficiencia) : undefined,
            page: 1,
        });
        setFiltrosAbertos(false);
    }

    function limparFiltros() {
        setEsbocoAtivo('');
        setEsbocoSexo('');
        setEsbocoExpirado(false);
        setEsbocoModalidade('');
        setEsbocoDeficiencia('');
    }

    function aoMudarPagina(pagina: number) {
        aoAplicar({ ...aplicado, page: pagina });
    }

    function aoMudarPorPagina(porPagina: number) {
        aoAplicar({ ...aplicado, por_pag: porPagina, page: 1 });
    }

    const [modalExportarAberto, setModalExportarAberto] = useState(false);
    const [dadosExportacao, setDadosExportacao] = useState<AtletaListagem[]>([]);
    const [gerandoRelatorio, setGerandoRelatorio] = useState(false);
    const [tituloRelatorio, setTituloRelatorio] = useState('Relatório de Atletas');
    const [nomeModalidadeExport, setNomeModalidadeExport] = useState<string | undefined>(undefined);
    const [nomeDeficienciaExport, setNomeDeficienciaExport] = useState<string | undefined>(undefined);
    const [modalImportarAberto, setModalImportarAberto] = useState(false);

    async function prepararExportacao() {
        setGerandoRelatorio(true);
        try {
            const resposta = await listarTodosAtletas(aplicado);
            setDadosExportacao(resposta.data);

            const nomeMod = opcoesModalidades?.find(
                (o) => String(o.id) === String(aplicado.modalidade_id)
            )?.rotulo;
            const nomeDef = opcoesDeficiencias?.find(
                (o) => String(o.id) === String(aplicado.deficiencia_id)
            )?.rotulo;

            setNomeModalidadeExport(nomeMod);
            setNomeDeficienciaExport(nomeDef);
            setModalExportarAberto(true);
        } catch (error) {
            console.error("Erro ao buscar dados para exportação", error);
            alert("Erro ao gerar relatório. Tente novamente.");
        } finally {
            setGerandoRelatorio(false);
        }
    }

    const pode = usePode();

    return <div className="container-listagem">
        <CabecalhoPagina
            titulo="Listagem de Atletas"
            acoes={[
                ...(pode('cadastro')
                    ? [{ rotulo: 'Novo', para: '/cadastro/atletas' }]
                    : []),
                ...(pode('admin')
                    ? [{
                        rotulo: 'Importar',
                        aoClicar: () => setModalImportarAberto(true),
                        icone: (
                            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                <path d="M12 16V4m0 0 4 4m-4-4-4 4M4 20h16"
                                    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        ),
                    }]
                    : []),
            ]}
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
                    valorAtivo={esbocoAtivo}
                    aoMudarAtivo={setEsbocoAtivo}
                    valorSexo={esbocoSexo}
                    aoMudarSexo={setEsbocoSexo}
                    valorExpirado={esbocoExpirado}
                    aoMudarExpirado={setEsbocoExpirado}
                    valorModalidade={esbocoModalidade}
                    aoMudarModalidade={setEsbocoModalidade}
                    opcoesModalidades={opcoesModalidades}
                    carregandoModalidades={carregandoModalidades}
                    valorDeficiencia={esbocoDeficiencia}
                    aoMudarDeficiencia={setEsbocoDeficiencia}
                    opcoesDeficiencias={opcoesDeficiencias}
                    carregandoDeficiencias={carregandoDeficiencias}
                    aoAplicar={aplicarFiltros}
                    aoLimpar={limparFiltros}
                />
            </form>

            <Tabela
                atletas={paginacao.data}
                carregando={carregando}
                aoExportar={prepararExportacao}
                gerandoRelatorio={gerandoRelatorio}
                aoImportar={() => setModalImportarAberto(true)}
                aplicado={aplicado}
            />

            <Paginacao
                meta={paginacao.meta}
                aoMudarPagina={aoMudarPagina}
                aoMudarPorPagina={aoMudarPorPagina}
            />

            <ModalExportar
                aberto={modalExportarAberto}
                titulo={tituloRelatorio}
                aoMudarTitulo={setTituloRelatorio}
                aoFechar={() => setModalExportarAberto(false)}
                dados={dadosExportacao}
                aplicado={aplicado}
                nomeModalidade={nomeModalidadeExport}
                nomeDeficiencia={nomeDeficienciaExport}
            />

            <ModalImportar
                aberto={modalImportarAberto}
                aoFechar={() => setModalImportarAberto(false)}
            />
        </div>
    </div>;
}