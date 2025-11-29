import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:8080",
});

export const verificarContribuyente = (ruc) =>
    API.get(`/sri/existe?ruc=${ruc}`);

export const obtenerPersona = (ruc) =>
    API.get(`/sri/persona?ruc=${ruc}`);

export const obtenerVehiculo = (placa) =>
    API.get(`/vehiculo/placa?numero=${placa}`);

export const obtenerLicencia = (cedula) =>
    API.get(`/ant/licencia?cedula=${cedula}`);
