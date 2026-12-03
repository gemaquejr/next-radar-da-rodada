type PrecoNaRodada = {
    jogadorId: string;
    rodada: number;
    precoEmCentesimos: number;
};

export const precosExemplo: PrecoNaRodada[] = [
    { jogadorId: 'lucas', rodada: 8, precoEmCentesimos: 840 },
    { jogadorId: 'rafael', rodada: 8, precoEmCentesimos: 1400 },
    { jogadorId: 'lucas', rodada: 9, precoEmCentesimos: 910 },
    { jogadorId: 'rafael', rodada: 9, precoEmCentesimos: 1360 },
];