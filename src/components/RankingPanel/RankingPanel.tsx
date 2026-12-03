'use client';

import { useState } from 'react';
import { TopTres } from '@/components/TopTres/TopTres';
import { partidasExemplo } from '@/data/partidas-exemplo';
import { pontuacoesExemplo } from '@/data/pontuacoes-exemplo';
import { montarRankingPorPosicao } from '@/domain/ranking';
import { identificarMando } from '@/domain/partida';
import type { Partida } from '@/domain/partida';
import { calcularMediasDoConfronto } from '@/domain/pontuacao';
import { precosExemplo } from '@/data/precos-exemplo';
import { situacoesExemplo } from '@/data/situacoes-exemplo';

const jogadoresExemplo = [
    { id: 'bruno', nome: 'Bruno', posicao: 'meia', timeId: 'flamengo' },
    { id: 'lucas', nome: 'Lucas', posicao: 'meia', timeId: 'flamengo' },
    { id: 'rafael', nome: 'Rafael', posicao: 'meia', timeId: 'flamengo' },
    { id: 'goleiro', nome: 'Goleiro', posicao: 'goleiro', timeId: 'flamengo' },
    { id: 'andre', nome: 'André', posicao: 'atacante', timeId: 'gremio' },
];

const clubesPorId: Record<string, string> = {
    flamengo: 'Flamengo',
    gremio: 'Grêmio',
    bahia: 'Bahia',
};

const estadiosPorId: Record<string, string> = {
    'arena-do-gremio': 'Arena do Grêmio',
    'allianz-parque': 'Allianz Parque',
};

function descreverConfronto(partida: Partida, timeId: string): string {
    const mando = identificarMando(partida, timeId);
    const adversarioId =
        mando === 'mandante' ? partida.visitanteId : partida.mandanteId;

    const adversario = clubesPorId[adversarioId] ?? adversarioId;
    const estadio = estadiosPorId[partida.estadioId] ?? partida.estadioId;
    const papel = mando === 'mandante' ? 'Mandante' : 'Visitante';

    return `${adversario} · ${papel} · ${estadio}`;
}

function formatarRecorte({ media, jogos }: { media: number | null; jogos: number }) {
    if (media === null) {
        return 'Sem histórico';
    }

    const valor = media.toLocaleString('pt-BR', {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
    });

    return `${valor} · ${jogos} ${jogos === 1 ? 'jogo' : 'jogos'}`;
}

export function RankingPanel() {
    const [rodadaAlvo, setRodadaAlvo] = useState(8);
    const [posicao, setPosicao] = useState('meia');
    const [precoMaximo, setPrecoMaximo] = useState<number | null>(null);

    const ranking = montarRankingPorPosicao(
        jogadoresExemplo,
        posicao,
        rodadaAlvo,
        pontuacoesExemplo,
        partidasExemplo,
    ).map((jogador) => {
        const registro = situacoesExemplo.find(
            (item) => item.jogadorId === jogador.id && item.rodada === rodadaAlvo,
        );

        return {
            ...jogador,
            situacao: registro?.situacao ?? 'Sem informação',
        };
    });

    const linhasDaTabela = ranking
        .map((jogador) => ({
            jogador,
            preco: precosExemplo.find(
                (registro) =>
                    registro.jogadorId === jogador.id && registro.rodada === rodadaAlvo,
            ),
        }))
        .filter(({ preco }) => {
            if (precoMaximo === null) {
                return true;
            }

            return preco !== undefined && preco.precoEmCentesimos <= precoMaximo;
        });

    return (
        <section aria-labelledby="titulo-ranking">
            <h2 id="titulo-ranking">Ranking por posição</h2>

            <label>
                Rodada{' '}
                <select
                    value={rodadaAlvo}
                    onChange={(evento) => setRodadaAlvo(Number(evento.target.value))}
                >
                    <option value={8}>8</option>
                    <option value={9}>9</option>
                </select>
            </label>

            <label>
                Posição{' '}
                <select
                    value={posicao}
                    onChange={(evento) => setPosicao(evento.target.value)}
                >
                    <option value="meia">Meias</option>
                    <option value="atacante">Atacantes</option>
                    <option value="goleiro">Goleiros</option>
                </select>
            </label>

            <label>
                Preço máximo{' '}
                <select
                    value={precoMaximo ?? ''}
                    onChange={(evento) => {
                        const valor = evento.target.value;
                        setPrecoMaximo(valor === '' ? null : Number(valor));
                    }}
                >
                    <option value="">Sem limite</option>
                    <option value={1000}>C$ 10,00</option>
                    <option value={1400}>C$ 14,00</option>
                </select>
            </label>

            <table>
                <caption>Desempenho antes da rodada {rodadaAlvo}</caption>
                <thead>
                    <tr>
                        <th scope="col">Jogador</th>
                        <th scope="col">Média de pontos</th>
                        <th scope="col">Jogos na amostra</th>
                        <th scope="col">Preço</th>
                        <th scope="col">Confronto da rodada</th>
                        <th scope="col">Mesmo mando</th>
                        <th scope="col">Mesmo mando no estádio</th>
                    </tr>
                </thead>
                <tbody>
                    {linhasDaTabela.map(({ jogador, preco }) => {
                        const confronto = partidasExemplo.find(
                            (jogo) =>
                                jogo.rodada === rodadaAlvo &&
                                identificarMando(jogo, jogador.timeId) !== null,
                        );

                        const recortes = confronto
                            ? calcularMediasDoConfronto(
                                jogador.id,
                                jogador.timeId,
                                confronto,
                                pontuacoesExemplo,
                                partidasExemplo,
                            )
                            : null;

                        return (
                            <tr key={jogador.id}>
                                <th scope="row">{jogador.nome}</th>
                                <td>
                                    {jogador.media === null
                                        ? 'Sem média'
                                        : jogador.media.toLocaleString('pt-BR', {
                                            minimumFractionDigits: 1,
                                            maximumFractionDigits: 1,
                                        })}
                                </td>
                                <td>{jogador.jogos}</td>
                                <td>
                                    {preco
                                        ? `C$ ${(preco.precoEmCentesimos / 100).toLocaleString('pt-BR', {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2,
                                        })}`
                                        : 'Preço indisponível'}
                                </td>
                                <td>
                                    {confronto
                                        ? descreverConfronto(confronto, jogador.timeId)
                                        : 'Confronto não cadastrado'}
                                </td>
                                <td>{recortes ? formatarRecorte(recortes.mesmoMando) : '—'}</td>
                                <td>
                                    {recortes ? formatarRecorte(recortes.mesmoMandoNoEstadio) : '—'}
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>

            <TopTres
                key={`${rodadaAlvo}:${posicao}`}
                candidatos={ranking}
                rodada={rodadaAlvo}
                posicao={posicao}
            />
        </section>
    );
}