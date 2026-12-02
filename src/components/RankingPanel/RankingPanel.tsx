'use client';

import { useState } from 'react';
import { TopTres } from '@/components/TopTres/TopTres';
import { partidasExemplo } from '@/data/partidas-exemplo';
import { pontuacoesExemplo } from '@/data/pontuacoes-exemplo';
import { montarRankingPorPosicao } from '@/domain/ranking';
import { identificarMando } from '@/domain/partida';
import type { Partida } from '@/domain/partida';
import { calcularMediasDoConfronto } from '@/domain/pontuacao';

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

    const ranking = montarRankingPorPosicao(
        jogadoresExemplo,
        posicao,
        rodadaAlvo,
        pontuacoesExemplo,
        partidasExemplo,
    );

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

            <table>
                <caption>Desempenho antes da rodada {rodadaAlvo}</caption>
                <thead>
                    <tr>
                        <th scope="col">Jogador</th>
                        <th scope="col">Média de pontos</th>
                        <th scope="col">Jogos na amostra</th>
                        <th scope="col">Confronto da rodada</th>
                        <th scope="col">Mesmo mando</th>
                        <th scope="col">Mesmo mando no estádio</th>
                    </tr>
                </thead>
                <tbody>
                    {ranking.map((jogador) => {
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