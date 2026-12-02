import type { PontuacaoNaPartida } from '@/domain/pontuacao';

export const pontuacoesExemplo: PontuacaoNaPartida[] = [
    { partidaId: 'partida-4-1', jogadorId: 'rafael', pontos: 8, timeId: 'flamengo' },
    { partidaId: 'partida-4-1', jogadorId: 'lucas', pontos: 0, timeId: 'flamengo' },
    { partidaId: 'partida-7-1', jogadorId: 'lucas', pontos: -2, timeId: 'sao paulo' },
];