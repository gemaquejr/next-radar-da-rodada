import type { Partida } from './partida';

export type PontuacaoNaPartida = {
    partidaId: string;
    jogadorId: string;
    pontos: number;
};

export function calcularMediaRecente(
    jogadorId: string,
    rodadaAlvo: number,
    pontuacoes: PontuacaoNaPartida[],
    partidas: Partida[],
): { media: number | null; jogos: number } {
    const historico = pontuacoes
        .filter((registro) => registro.jogadorId === jogadorId)
        .flatMap((registro) => {
            const partida = partidas.find((jogo) => jogo.id === registro.partidaId);

            if (!partida || partida.rodada >= rodadaAlvo) {
                return [];
            }

            return [{ rodada: partida.rodada, pontos: registro.pontos }];
        })
        .sort((a, b) => b.rodada - a.rodada)
        .slice(0, 5);

    const jogos = historico.length;

    if (jogos === 0) {
        return { media: null, jogos };
    }

    const total = historico.reduce((soma, jogo) => soma + jogo.pontos, 0);

    return { media: total / jogos, jogos };
}