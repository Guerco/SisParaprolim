import './ModalImportar.css';
import { useRef, useState, type DragEvent } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { importarAtletas } from '../../services/AtletaService';
import type AtletaImportResultado from '../../types/entidades/atleta/AtletaImportResultado';

interface ModalImportarProps {
    aberto: boolean;
    aoFechar: () => void;
}

const MODELO_CSV = '/modelos/modelo-importacao-atletas.csv';
const LIMITE_ERROS_EXIBIDOS = 50;

export default function ModalImportar({ aberto, aoFechar }: ModalImportarProps) {
    const queryClient = useQueryClient();
    const inputRef = useRef<HTMLInputElement>(null);
    const [arquivo, setArquivo] = useState<File | null>(null);
    const [resultado, setResultado] = useState<AtletaImportResultado | null>(null);
    const [arrastando, setArrastando] = useState(false);

    const { mutate, isPending } = useMutation({
        mutationFn: (file: File) => importarAtletas(file),
        onSuccess: (res) => {
            setResultado(res);
            queryClient.invalidateQueries({ queryKey: ["atletas"] });
        },
        meta: { silencioso: true },
    });

    if (!aberto) return null;

    function fechar() {
        if (isPending) return;
        const importou = resultado !== null;
        setArquivo(null);
        setResultado(null);
        setArrastando(false);
        aoFechar();
        if (importou) {
            window.location.reload();
        }
    }

    function escolher(e: React.ChangeEvent<HTMLInputElement>) {
        const f = e.target.files?.[0] ?? null;
        setArquivo(f);
    }

    function aoSoltar(e: DragEvent<HTMLDivElement>) {
        e.preventDefault();
        setArrastando(false);
        const f = e.dataTransfer.files?.[0] ?? null;
        if (f) setArquivo(f);
    }

    function importar() {
        if (arquivo) mutate(arquivo);
    }

    function exportarErros() {
        if (!resultado || resultado.erros.length === 0) return;

        const erros = resultado.erros;
        const colunasDados = Object.keys(erros[0].dados ?? {});
        const cabecalho = [...colunasDados, 'ERRO'];

        const escapar = (v: unknown) => {
            const s = String(v ?? '');
            return /[";\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
        };

        const linhas = erros.map((e) => {
            const valores = colunasDados.map((c) => escapar(e.dados?.[c] ?? ''));
            return [...valores, escapar(e.mensagem)].join(';');
        });

        const csv = [cabecalho.map(escapar).join(';'), ...linhas].join('\n');

        const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'erros_importacao_atletas.csv';
        link.click();
        URL.revokeObjectURL(url);
    }

    const etapa = resultado ? 'resultado' : 'selecionar';
    const erros = resultado?.erros ?? [];
    const totalErros = resultado?.erros_total ?? erros.length;
    const errosExibidos = erros.slice(0, LIMITE_ERROS_EXIBIDOS);

    return (
        <div className="modal-fundo" onClick={fechar}>
            <div className="modal-conteudo modal-importar" onClick={(e) => e.stopPropagation()}>
                <h3 className="modal-titulo">Importar Atletas</h3>

                {etapa === 'selecionar' && (
                    <>
                        <div className="importar-aviso">
                            <p>
                                Use o <strong>modelo CSV</strong> abaixo como base. <strong>Atenção:</strong> nomes com
                                caracteres diferentes ou inconsistentes podem gerar registros duplicados
                                (ex.: <code>Natação</code> e <code>NATAÇÃO</code> viram a mesma modalidade;
                                já <code>Nataçao</code> e <code>Natação</code> <strong>não</strong> são unificados).
                                Revise o arquivo antes de importar.
                            </p>
                            <a href={MODELO_CSV} download className="botao-novo importar-link-modelo">
                                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                    <path d="M12 3v12m0 0 4-4m-4 4-4-4M4 21h16"
                                        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                Baixar modelo CSV
                            </a>
                        </div>

                        <div
                            className={`importar-dropzone${arrastando ? ' arrastando' : ''}${arquivo ? ' com-arquivo' : ''}`}
                            onDragOver={(e) => { e.preventDefault(); setArrastando(true); }}
                            onDragLeave={() => setArrastando(false)}
                            onDrop={aoSoltar}
                            onClick={() => inputRef.current?.click()}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click(); }}
                        >
                            <input
                                ref={inputRef}
                                type="file"
                                accept=".csv,.txt"
                                hidden
                                onChange={escolher}
                            />
                            {arquivo
                                ? <>
                                    <span className="importar-arquivo-nome">{arquivo.name}</span>
                                    <span className="importar-arquivo-trocar">Clique ou arraste para trocar</span>
                                </>
                                : <>
                                    <span className="importar-dropzone-icone">
                                        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                            <path d="M12 16V4m0 0 4 4m-4-4-4 4M4 20h16"
                                                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </span>
                                    <span>Arraste o CSV aqui ou <strong>clique para escolher</strong></span>
                                </>
                            }
                        </div>

                        <div className="modal-acoes" style={{ justifyContent: 'space-between' }}>
                            <button className="botao botao--cancelar" type="button" onClick={fechar}>
                                Cancelar
                            </button>
                            <button
                                className="botao botao--primario"
                                type="button"
                                disabled={!arquivo || isPending}
                                onClick={importar}
                            >
                                {isPending ? 'Importando...' : 'Importar'}
                            </button>
                        </div>
                    </>
                )}

                {etapa === 'resultado' && resultado && (
                    <>
                        <div className="importar-resumo">
                            <div className="importar-resumo-item importar-resumo-ok">
                                <span className="importar-resumo-num">{resultado.importados}</span>
                                <span>atleta{resultado.importados === 1 ? '' : 's'} importado{resultado.importados === 1 ? '' : 's'}</span>
                            </div>
                            {totalErros > 0 && (
                                <div className="importar-resumo-item importar-resumo-erro">
                                    <span className="importar-resumo-num">{totalErros}</span>
                                    <span>linha{totalErros === 1 ? '' : 's'} com erro</span>
                                </div>
                            )}
                        </div>

                        {errosExibidos.length > 0 && (
                            <div className="importar-erros">
                                <table className="importar-erros-tabela">
                                    <thead>
                                        <tr>
                                            <th>Linha</th>
                                            <th>Erro</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {errosExibidos.map((e, i) => (
                                            <tr key={i}>
                                                <td className="importar-erros-linha">{e.linha}</td>
                                                <td>{e.mensagem}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                                {totalErros > LIMITE_ERROS_EXIBIDOS && (
                                    <p className="importar-erros-mais">
                                        e mais {totalErros - LIMITE_ERROS_EXIBIDOS} erro{totalErros - LIMITE_ERROS_EXIBIDOS === 1 ? '' : 's'}...
                                    </p>
                                )}
                            </div>
                        )}

                        <div className="modal-acoes" style={{ justifyContent: 'space-between' }}>
                            <div>
                                {erros.length > 0 && (
                                    <button
                                        className="botao botao--secundario"
                                        type="button"
                                        onClick={exportarErros}
                                    >
                                        Exportar erros (CSV)
                                    </button>
                                )}
                            </div>
                            <button className="botao botao--primario" type="button" onClick={fechar}>
                                Concluir
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}