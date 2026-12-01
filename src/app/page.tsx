import { FootballPitch } from '@/components/FootballPitch/FootballPitch';
import type { JogadorNoCampo } from '@/components/FootballPitch/FootballPitch.types';
import { Intro } from '@/components/Intro/Intro';
import { escalacaoExemplo } from '@/data/escalacao-exemplo';
import { partidasExemplo } from '@/data/partidas-exemplo';
import { RankingPanel } from '@/components/RankingPanel/RankingPanel';

const posicoesExemplo: JogadorNoCampo[] = [
  { id: 'atacante', nome: 'Atacante', x: 50, y: 15 },
  { id: 'rafael', nome: 'Rafael', x: 50, y: 35 },
  { id: 'goleiro', nome: 'Goleiro', x: 50, y: 90 },
];

const nomesPorId: Record<string, string> = {
  flamengo: 'Flamengo',
  bahia: 'Bahia',
  pacaembu: 'Pacaembu',
  lucas: 'Lucas',
  bruno: 'Bruno',
  rafael: 'Rafael',
};

export default function Home() {
  const partida = partidasExemplo.find(
    (jogo) => jogo.id === escalacaoExemplo.partidaId,
  );

  if (!partida) {
    return (
      <main>
        <Intro />
        <p>Partida da escalação não encontrada.</p>
      </main>
    );
  }

  const { relacionados, timeId } = escalacaoExemplo;

  const titulares = posicoesExemplo.filter((posicao) =>
    relacionados.some(
      (jogador) =>
        jogador.jogadorId === posicao.id &&
        jogador.papelInicial === 'titular',
    ),
  );

  const reservas = relacionados.filter(
    (jogador) => jogador.papelInicial === 'reserva',
  );

  return (
    <main>
      <Intro />

      <section aria-labelledby="titulo-partida">
        <h2 id="titulo-partida">
          {nomesPorId[partida.mandanteId]} × {nomesPorId[partida.visitanteId]}
        </h2>
        <p>Rodada {partida.rodada} · {nomesPorId[partida.estadioId]}</p>
        <p>Mandante: {nomesPorId[partida.mandanteId]}</p>

        <h3>Escalação inicial do {nomesPorId[timeId]}</h3>
        <FootballPitch jogadores={titulares} />

        <h3>Banco de reservas</h3>
        <ul>
          {reservas.map(({ jogadorId }) => {
            const entrada = escalacaoExemplo.substituicoes.find(
              (troca) => troca.entrouId === jogadorId,
            );

            return (
              <li key={jogadorId}>
                <details>
                  <summary>{nomesPorId[jogadorId] ?? jogadorId}</summary>

                  {entrada ? (
                    <p>
                      Entrou aos {entrada.minuto} minutos no lugar de{' '}
                      {nomesPorId[entrada.saiuId] ?? entrada.saiuId}.
                    </p>
                  ) : (
                    <p>Ficou no banco.</p>
                  )}
                </details>
              </li>
            );
          })}
        </ul>
      </section>
          <RankingPanel />
    </main>
  );
}