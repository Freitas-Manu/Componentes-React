import { useState } from 'react';

export default function SenhaSecreta() {
    const [senha, setSenha] = useState('');
    const palavraMagica = 'REACT123';

    return (
        <div style={{ padding: '20px', border: '1px solid #000' }}>
            <label>Digite a Senha: </label>
            <input type="text" value={senha} onChange={(e) => setSenha(e.target.value)} />

            {senha === palavraMagica ? (
                <p style={{ color: 'limegreen', fontWeight: 'bold' }}>Acesso Concedido</p>
            ) : (
                <p style={{ color: 'red' }}>Acesso Negado!</p>
            )}
        </div>
    );
}
