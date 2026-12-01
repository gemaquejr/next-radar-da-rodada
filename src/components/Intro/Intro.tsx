import styles from './Intro.module.css';

export function Intro() {
    return (
        <header className={styles.intro}>
            <h1>Radar da Rodada</h1>
            <p>Compare jogadores por posição e prepare sua escalação no Cartola.</p>
        </header>
    );
}