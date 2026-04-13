import { useState } from 'react';

export default function CampoDigitacao() {
    const [termo, setTermo] = useState('');

    return (
        <div>
            <h1>{termo}</h1>
            <input
                type="text"
                placeholder="Digite algo..."
                value={termo}
                onChange={(event) => setTermo(event.target.value)}
            />
        </div>
    );
}
