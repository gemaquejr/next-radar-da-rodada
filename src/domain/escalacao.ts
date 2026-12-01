type JogadorRelacionado = {
    jogadorId: string;
    papelInicial: 'titular' | 'reserva';
};

type Substituicao = {
    minuto: number;
    saiuId: string;
    entrouId: string;
};

export type EscalacaoDoTime = {
    partidaId: string;
    timeId: string;
    relacionados: JogadorRelacionado[];
    substituicoes: Substituicao[];
};

export function disputouPartida(
    escalacao: EscalacaoDoTime,
    jogadorId: string,
): boolean {
    const foiTitular = escalacao.relacionados.some(
        (jogador) =>
            jogador.jogadorId === jogadorId && jogador.papelInicial === 'titular',
    );

    const entrouEmCampo = escalacao.substituicoes.some(
        (substituicao) => substituicao.entrouId === jogadorId,
    );

    return foiTitular || entrouEmCampo;
}