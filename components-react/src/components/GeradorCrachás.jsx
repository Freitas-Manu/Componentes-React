export default function CrachaVisitante({ nome, acesso }) {
    return (
        <div style={{ border: '1px solid #ccc', padding: '15px', width: '250px' }}>
            <h2 style={{ margin: 0 }}>{nome}</h2>
            <p>
                Nível de Acesso: <strong>[{acesso}]</strong>
            </p>
        </div>
    );
}
