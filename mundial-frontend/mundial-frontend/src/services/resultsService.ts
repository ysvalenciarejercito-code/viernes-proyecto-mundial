// src/services/resultsService.ts

export const getResults = async () => {
  // Leemos el Token desde el almacenamiento para cumplir la validación del Bearer Token
const token = localStorage.getItem("token");

if (!token) {
    throw new Error("No autorizado. Falta el Bearer Token.");
}

  // Simulamos datos reales del mundial que se pintarán en tu pantalla de Results
const resultadosSimulados = [
    { id: 1, equipoLocal: "Colombia", equipoVisitante: "Brasil", golesLocal: 2, golesVisitante: 1 },
    { id: 2, equipoLocal: "Argentina", equipoVisitante: "Francia", golesLocal: 3, golesVisitante: 3 },
    { id: 3, equipoLocal: "España", equipoVisitante: "Alemania", golesLocal: 1, golesVisitante: 0 }
];

return resultadosSimulados;
};