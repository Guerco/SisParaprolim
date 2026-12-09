import type { ReactNode } from 'react';

interface CadastroSecaoProps {
    titulo: string;
    children: ReactNode;
}

export default function CadastroSecao({ titulo, children }: CadastroSecaoProps) {
    return <section className="secao">
        <h3 className="secao-titulo">{titulo}</h3>
        {children}
    </section>;
}