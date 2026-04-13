export default function AvisoSistema({ mensagem, corAlerta }) {
    return (
        <div
            style={{
                backgroundColor: corAlerta,
                padding: '10px',
                color: 'white',
                fontWeight: 'bold',
            }}>
            {mensagem}
        </div>
    );
}
