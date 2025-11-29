function Resultado({ data }) {
    return (
        <div>
            <h2>Resultados</h2>
            <pre>{JSON.stringify(data, null, 2)}</pre>
        </div>
    );
}

export default Resultado;
