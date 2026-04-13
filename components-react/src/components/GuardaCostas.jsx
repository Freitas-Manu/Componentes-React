import { useState } from 'react';

export default function AcessoBancario() {
    const [estaLogado, setEstaLogado] = useState(false);

    return (
        <div style={{ marginTop: '20px' }}>
            {estaLogado ? (
                <p style={{ fontSize: '24px' }}>🔑 Bem vindo ao Dashboard</p>
            ) : (
                <button onClick={() => setEstaLogado(true)}>Fazer Login</button>
            )}

            {estaLogado && (
                <button
                    onClick={() => setEstaLogado(false)}
                    style={{ display: 'block', marginTop: '10px' }}>
                    Sair
                </button>
            )}
        </div>
    );
}
