import type { JogadorNoCampo } from './FootballPitch.types';
import styles from './FootballPitch.module.css';

type FootballPitchProps = {
    jogadores: JogadorNoCampo[];
};

export function FootballPitch({ jogadores }: FootballPitchProps) {
    return (
        <ul className={styles.campo} aria-label="Posições iniciais dos jogadores">
            {jogadores.map((jogador) => (
                <li
                    key={jogador.id}
                    className={styles.jogador}
                    style={{ left: `${jogador.x}%`, top: `${jogador.y}%` }}
                >
                    {jogador.nome}
                </li>
            ))}
        </ul>
    );
}