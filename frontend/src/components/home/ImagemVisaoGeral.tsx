import './ImagemVisaoGeral.css';
import type { Ref } from 'react';
import CartaoIndicador from './CartaoIndicador';
import logo from '../../../public/logotipo.png';
import type EstatisticasGerais from '../../types/estatisticas/EstatisticasGerais';

function partesDaData() {
    const hoje = new Date();
    const semana = hoje.toLocaleDateString('pt-BR', { weekday: 'long' });
    return {
        semana: semana.charAt(0).toUpperCase() + semana.slice(1),
        completa: hoje.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' }),
    };
}

interface ImagemVisaoGeralProps {
    dados: EstatisticasGerais;
    ref?: Ref<HTMLDivElement>;
}

// Cartão só para virar PNG: fica fora da tela, com tamanho fixo.
// O "ref" vai no elemento interno, que não tem posicionamento (senão a imagem sai em branco).
export default function ImagemVisaoGeral({ dados, ref }: ImagemVisaoGeralProps) {
    const { semana, completa } = partesDaData();

    return <div className="imagem-fora" aria-hidden="true">
        <div ref={ref} className="imagem-visao">
            <img className="imagem-logo" src={logo} alt="" />

            <div className="imagem-cartao">
                <div className="imagem-data">
                    <span className="imagem-data-rotulo">Panorama do dia</span>
                    <span className="imagem-data-semana">{semana}</span>
                    <span className="imagem-data-completa">{completa}</span>
                </div>

                <h2 className="imagem-titulo">Visão Geral</h2>

                <div className="imagem-topo">
                    <CartaoIndicador cor="total" formato="grande" rotulo="Total Atletas" valor={dados.total_atletas} className="imagem-total" />
                    <CartaoIndicador cor="ativo" rotulo="Ativos" valor={dados.total_atletas_ativos} />
                    <CartaoIndicador cor="inativo" rotulo="Inativos" valor={dados.total_atletas_inativos} />
                </div>

                <CartaoIndicador
                    cor="expirado"
                    rotulo="Atletas com Atestado Expirado"
                    valor={dados.total_atletas_atestado_expirado}
                    className="imagem-expirado"
                />

                <h3 className="imagem-subtitulo">Modalidades com mais atletas</h3>
                <div className="imagem-modalidades">
                    {dados.modalidades.slice(0, 3).map((m) => (
                        <CartaoIndicador key={m.id} cor="modalidade" formato="centro" rotulo={m.modalidade} valor={m.total_atletas} />
                    ))}
                </div>
            </div>
        </div>
    </div>;
}