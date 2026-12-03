'use client';

import { useSyncExternalStore } from 'react';

type Candidato = {
    id: string;
    nome: string;
    situacao: string;
};

type TopTresProps = {
    candidatos: Candidato[];
    rodada: number;
    posicao: string;
};

const eventoTopTres = 'radar-da-rodada:top3-alterado';

function observarTopTres(notificar: () => void) {
    window.addEventListener(eventoTopTres, notificar);
    window.addEventListener('storage', notificar);

    return () => {
        window.removeEventListener(eventoTopTres, notificar);
        window.removeEventListener('storage', notificar);
    };
}

function lerIds(valor: string): string[] {
    try {
        const dados: unknown = JSON.parse(valor);

        if (!Array.isArray(dados)) {
            return [];
        }

        const ids = dados.filter((id): id is string => typeof id === 'string');

        return [...new Set(ids)].slice(0, 3);
    } catch {
        return [];
    }
}

function useIdsSalvos(chave: string): string[] {
    const registro = useSyncExternalStore(
        observarTopTres,
        () => window.localStorage.getItem(chave) ?? '[]',
        () => '[]',
    );

    return lerIds(registro);
}

export function TopTres({ candidatos, rodada, posicao }: TopTresProps) {
    const chave = `radar-da-rodada:top3:${rodada}:${posicao}`;

    const chaveAnterior = `radar-da-rodada:top3:${rodada - 1}:${posicao}`;

    const selecionados = useIdsSalvos(chave).filter((id) =>
        candidatos.some((candidato) => candidato.id === id),
    );

    const idsAnteriores = useIdsSalvos(chaveAnterior);

    function salvar(ids: string[]) {
        window.localStorage.setItem(chave, JSON.stringify(ids));
        window.dispatchEvent(new Event(eventoTopTres));
    }

    function adicionar(id: string) {
        if (selecionados.length >= 3 || selecionados.includes(id)) {
            return;
        }

        salvar([...selecionados, id]);
    }

    function remover(id: string) {
        salvar(selecionados.filter((atual) => atual !== id));
    }

    function subir(indice: number) {
        if (indice <= 0 || indice >= selecionados.length) {
            return;
        }

        const novaOrdem = [...selecionados];
        novaOrdem[indice - 1] = selecionados[indice];
        novaOrdem[indice] = selecionados[indice - 1];

        salvar(novaOrdem);
    }

    // O return com o JSX que você já tem começa aqui.
    return (
        <section aria-labelledby="titulo-top-tres">
            <h3 id="titulo-top-tres">Meu top 3</h3>
            <p>{selecionados.length} de 3 escolhidos</p>

            <ul>
                {candidatos.map(({ id, nome }) => (
                    <li key={id}>
                        <button
                            type="button"
                            onClick={() => adicionar(id)}
                            disabled={selecionados.length >= 3 || selecionados.includes(id)}
                        >
                            Adicionar {nome}
                        </button>
                    </li>
                ))}
            </ul>

            <ol>
                {selecionados.map((id, indice) => {
                    const candidato = candidatos.find((item) => item.id === id);
                    const nome = candidato?.nome ?? id;

                    return (
                        <li key={id}>
                            {nome} · {candidato?.situacao ?? 'Sem informação'}{' '}
                            <button
                                type="button"
                                onClick={() => subir(indice)}
                                disabled={indice === 0}
                                aria-label={`Subir ${nome} uma posição`}
                            >
                                Subir
                            </button>{' '}
                            <button type="button" onClick={() => remover(id)}>
                                Remover {nome}
                            </button>
                        </li>
                    );
                })}
            </ol>
            <h4>Minha seleção da rodada {rodada - 1}</h4>

            {idsAnteriores.length === 0 ? (
                <p>Nenhuma seleção salva para esta posição na rodada anterior.</p>
            ) : (
                <ol>
                    {idsAnteriores.map((id) => {
                        const candidato = candidatos.find((item) => item.id === id);

                        return (
                            <li key={id}>
                                {candidato ? (
                                    <>
                                        {candidato.nome}{' '}
                                        <button
                                            type="button"
                                            onClick={() => adicionar(id)}
                                            disabled={selecionados.length >= 3 || selecionados.includes(id)}
                                        >
                                            Copiar {candidato.nome} para a rodada {rodada}
                                        </button>
                                    </>
                                ) : (
                                    `${id} (fora da lista atual)`
                                )}
                            </li>
                        );
                    })}
                </ol>
            )}
        </section>
    );
}