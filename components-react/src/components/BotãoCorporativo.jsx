export default function BotaoVerde() {
    const estiloBotao = {
        backgroundColor: 'darkgreen',
        color: 'white',
        borderRadius: '10px',
        padding: '10px 20px',
        border: 'none',
        cursor: 'pointer',
    };

    return <button style={estiloBotao}>Confirmar Cadastro</button>;
}
