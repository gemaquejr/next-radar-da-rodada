'use client';

import { useState } from 'react';
import { TopTres } from '@/components/TopTres/TopTres';
import { partidasExemplo } from '@/data/partidas-exemplo';
import { pontuacoesExemplo } from '@/data/pontuacoes-exemplo';
import { montarRankingPorPosicao } from '@/domain/ranking';

// Mova jogadoresExemplo para cá.
const jogadoresExemplo = [
    { id: 'bruno', nome: 'Bruno', posicao: 'meia' },
    { id: 'lucas', nome: 'Lucas', posicao: 'meia' },
    { id: 'rafael', nome: 'Rafael', posicao: 'meia' },
    { id: 'goleiro', nome: 'Goleiro', posicao: 'goleiro' },
    { id: 'andre', nome: 'André', posicao: 'atacante' },
];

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

    // O return com a seção do ranking entra aqui.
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
                    </tr>
                </thead>
                <tbody>
                    {ranking.map((jogador) => (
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
                        </tr>
                    ))}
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