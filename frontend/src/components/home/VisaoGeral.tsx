import { useNavigate } from 'react-router';
import { useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import CartaoIndicador from './CartaoIndicador';
import ImagemVisaoGeral from './ImagemVisaoGeral';
import { notificar } from '../../notificacoes/store';
import type EstatisticasGerais from '../../types/estatisticas/EstatisticasGerais';

export default function VisaoGeral({ dados }: { dados: EstatisticasGerais }) {
    const navegar = useNavigate();
    const imagemRef = useRef<HTMLDivElement>(null);
    const [gerando, setGerando] = useState(false);

    function abrirAtletas(filtro?: string) {
        navegar(filtro ? `/listagem/atletas?${filtro}` : '/listagem/atletas');
    }

    async function salvarImagem() {
        if (!imagemRef.current || gerando) return;
        setGerando(true);
        try {
            const url = await toPng(imagemRef.current, { pixelRatio: 2 });
            const link = document.createElement('a');
            link.href = url;
            link.download = `visao-geral-${new Date().toLocaleDateString('en-CA')}.png`;
            link.click();
        } catch {
            notificar('erro', 'Não foi possível gerar a imagem.');
        } finally {
            setGerando(false);
        }
    }

    return <section className="visao-geral">
        <div className="visao-cabecalho">
            <h2 className="visao-titulo">Visão Geral</h2>

            <button
                type="button"
                className="botao-salvar-imagem"
                onClick={salvarImagem}
                disabled={gerando}
                title="Baixar a visão geral como imagem"
            >
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M12 4v11M7 11l5 5 5-5M5 20h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {gerando ? 'Gerando...' : 'Salvar'}
            </button>
        </div>

        <div className="visao-topo">
            <CartaoIndicador cor="total" formato="grande" rotulo="Total Atletas" valor={dados.total_atletas} className="visao-total" />
            <CartaoIndicador
                cor="ativo"
                clicavel
                rotulo="Ativos"
                valor={dados.total_atletas_ativos}
                aoClicar={() => abrirAtletas('esta_ativo=true')}
            />
            <CartaoIndicador
                cor="inativo"
                clicavel
                rotulo="Inativos"
                valor={dados.total_atletas_inativos}
                aoClicar={() => abrirAtletas('esta_ativo=false')}
            />
        </div>

        <CartaoIndicador
            cor="expirado"
            clicavel
            rotulo="Atletas com Atestado Expirado"
            valor={dados.total_atletas_atestado_expirado}
            className="visao-expirado"
            aoClicar={() => abrirAtletas('atestado_vencido=true')}
        />

        <h3 className="visao-subtitulo">Modalidades com mais atletas</h3>
        <div className="visao-modalidades">
            {dados.modalidades.slice(0, 3).map((m) => (
                <CartaoIndicador
                    key={m.id}
                    cor="modalidade"
                    formato="centro"
                    clicavel
                    rotulo={m.modalidade}
                    valor={m.total_atletas}
                    aoClicar={() => abrirAtletas(`modalidade_id=${m.id}`)}
                />
            ))}
        </div>

        <ImagemVisaoGeral ref={imagemRef} dados={dados} />
    </section>;
}