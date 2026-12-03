type SituacaoNaRodada = {
    jogadorId: string;
    rodada: number;
    situacao: 'Provável' | 'Dúvida' | 'Indisponível';
};

export const situacoesExemplo: SituacaoNaRodada[] = [
    { jogadorId: 'lucas', rodada: 8, situacao: 'Provável' },
    { jogadorId: 'lucas', rodada: 9, situacao: 'Dúvida' },
    { jogadorId: 'rafael', rodada: 8, situacao: 'Provável' },
    { jogadorId: 'rafael', rodada: 9, situacao: 'Indisponível' },
];