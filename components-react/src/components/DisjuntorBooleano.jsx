import { useState } from 'react';

export default function Disjuntor() {
    const [ligado, setLigado] = useState(false);

    return (
        <div>
            <h3>Status: {ligado ? 'Sistema ON' : 'Sistema OFF'}</h3>
            <button onClick={() => setLigado(!ligado)}>{ligado ? 'Desligar' : 'Ligar'}</button>
        </div>
    );
}
