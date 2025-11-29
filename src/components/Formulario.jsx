import { useState } from "react";

function Formulario({ onConsultar }) {
    const [email, setEmail] = useState("");
    const [ruc, setRuc] = useState("");
    const [placa, setPlaca] = useState("");
    const [cedula, setCedula] = useState("");

    const enviar = (e) => {
        e.preventDefault();
        onConsultar({ email, ruc, placa, cedula });
    };

    return (
        <form onSubmit={enviar}>
            <h2>Consulta Integral</h2>

            <input
                type="email"
                placeholder="Correo electrónico"
                onChange={(e) => setEmail(e.target.value)}
                required
            />

            <input
                type="text"
                placeholder="RUC"
                onChange={(e) => setRuc(e.target.value)}
                required
            />

            <input
                type="text"
                placeholder="Placa"
                onChange={(e) => setPlaca(e.target.value)}
                required
            />

            <input
                type="text"
                placeholder="Cédula (ANT)"
                onChange={(e) => setCedula(e.target.value)}
                required
            />

            <button type="submit">Consultar</button>
        </form>
    );
}

export default Formulario;
