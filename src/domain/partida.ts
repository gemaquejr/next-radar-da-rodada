export type Partida = {
    id: string;
    rodada: number;
    mandanteId: string;
    visitanteId: string;
    estadioId: string;
};

export function identificarMando(
    partida: Partida,
    timeId: string,
): 'mandante' | 'visitante' | null {
    if (timeId === partida.mandanteId) {
        return 'mandante';
    }

    if (timeId === partida.visitanteId) {
        return 'visitante';
    }

    return null;
}