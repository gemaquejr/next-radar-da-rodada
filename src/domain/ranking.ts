import type { Partida } from './partida';
import { calcularMediaRecente } from './pontuacao';
import type { PontuacaoNaPartida } from './pontuacao';

type JogadorParaRanking = {
    id: string;
    nome: string;
    posicao: string;
    timeId: string;
};

export function montarRankingPorPosicao(
    jogadores: JogadorParaRanking[],
    posicao: string,
    rodadaAlvo: number,
    pontuacoes: PontuacaoNaPartida[],
    partidas: Partida[],
) {
    return jogadores
        .filter((jogador) => jogador.posicao === posicao)
        .map((jogador) => ({
            ...jogador,
            ...calcularMediaRecente(jogador.id, rodadaAlvo, pontuacoes, partidas),
        }))
        .sort((a, b) => {
            const mediaA = a.media ?? -Infinity;
            const mediaB = b.media ?? -Infinity;

            if (mediaA !== mediaB) {
                return mediaA > mediaB ? -1 : 1;
            }

            if (a.jogos !== b.jogos) {
                return b.jogos - a.jogos;
            }

            return a.nome.localeCompare(b.nome, 'pt-BR');
        });
}