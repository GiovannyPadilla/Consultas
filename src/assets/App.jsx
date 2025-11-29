import { useState } from "react";
import Formulario from "../components/Formulario";
import Resultado from "../components/Resultado";

import {
    verificarContribuyente,
    obtenerPersona,
    obtenerVehiculo,
    obtenerLicencia,
} from "../api/backend";

function App() {
    const [resultado, setResultado] = useState(null);

    const consultar = async ({ ruc, placa, cedula }) => {
        try {
            const existe = await verificarContribuyente(ruc);

            if (!existe.data.existe) {
                alert("Este RUC no es un contribuyente.");
                return;
            }

            const persona = await obtenerPersona(ruc);
            const vehiculo = await obtenerVehiculo(placa);
            const licencia = await obtenerLicencia(cedula);

            setResultado({
                persona: persona.data,
                vehiculo: vehiculo.data,
                licencia: licencia.data,
            });

        } catch (error) {
            console.error(error);
            alert("Error al consultar datos.");
        }
    };

    return (
        <div>
            <Formulario onConsultar={consultar} />
            {resultado && <Resultado data={resultado} />}
        </div>
    );
}

export default App;
