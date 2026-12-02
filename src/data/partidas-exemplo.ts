import type { Partida } from '@/domain/partida';

export const partidasExemplo: Partida[] = [
    {
        id: 'partida-4-1',
        rodada: 4,
        mandanteId: 'flamengo',
        visitanteId: 'bahia',
        estadioId: 'pacaembu',
    },
    {
        id: 'partida-7-1',
        rodada: 7,
        mandanteId: 'flamengo',
        visitanteId: 'gremio',
        estadioId: 'allianz-parque',
    },
    {
        id: 'partida-8-1',
        rodada: 8,
        mandanteId: 'gremio',
        visitanteId: 'flamengo',
        estadioId: 'arena-do-gremio',
    },
    {
        id: 'partida-9-1',
        rodada: 9,
        mandanteId: 'flamengo',
        visitanteId: 'bahia',
        estadioId: 'allianz-parque',
    },
];