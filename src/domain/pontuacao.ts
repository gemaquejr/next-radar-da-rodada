import type { Partida } from './partida';
import { identificarMando } from './partida';

export type PontuacaoNaPartida = {
    partidaId: string;
    timeId: string;
    jogadorId: string;
    pontos: number;
};

export function calcularMediasDoConfronto(
    jogadorId: string,
    timeAtualId: string,
    confronto: Partida,
    pontuacoes: PontuacaoNaPartida[],
    partidas: Partida[],
) {
    const mando = identificarMando(confronto, timeAtualId);

    if (mando === null) {
        return null;
    }

    const temMesmoMando = (partida: Partida, registro: PontuacaoNaPartida) =>
        identificarMando(partida, registro.timeId) === mando;

    return {
        mesmoMando: calcularMediaRecente(
            jogadorId,
            confronto.rodada,
            pontuacoes,
            partidas,
            temMesmoMando,
        ),
        mesmoMandoNoEstadio: calcularMediaRecente(
            jogadorId,
            confronto.rodada,
            pontuacoes,
            partidas,
            (partida, registro) =>
                partida.estadioId === confronto.estadioId &&
                temMesmoMando(partida, registro),
        ),
    };
}

export function calcularMediaRecente(
    jogadorId: string,
    rodadaAlvo: number,
    pontuacoes: PontuacaoNaPartida[],
    partidas: Partida[],
    aceitarPartida: (partida: Partida, registro: PontuacaoNaPartida) => boolean =
        () => true,
): { media: number | null; jogos: number } {
    const historico = pontuacoes
        .filter((registro) => registro.jogadorId === jogadorId)
        .flatMap((registro) => {
            const partida = partidas.find((jogo) => jogo.id === registro.partidaId);

            if (
                !partida ||
                partida.rodada >= rodadaAlvo ||
                !aceitarPartida(partida, registro)
            ) {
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