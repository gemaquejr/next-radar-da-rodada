import type { EscalacaoDoTime } from '@/domain/escalacao';

export const escalacaoExemplo: EscalacaoDoTime = {
    partidaId: 'partida-4-1',
    timeId: 'flamengo',
    relacionados: [
        { jogadorId: 'rafael', papelInicial: 'titular' },
        { jogadorId: 'lucas', papelInicial: 'reserva' },
        { jogadorId: 'bruno', papelInicial: 'reserva' },
    ],
    substituicoes: [
        { minuto: 63, saiuId: 'rafael', entrouId: 'lucas' },
    ],
};