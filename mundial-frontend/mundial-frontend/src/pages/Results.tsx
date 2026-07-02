// src/pages/Results.tsx
import React, { useEffect, useState } from "react";

export default function Results() {
  // Estado para simular la carga de datos del Mundial
  const [partidos, setPartidos] = useState<any[]>([]);
  const [posiciones, setPosiciones] = useState<any[]>([]);
  const [ganadores, setGanadores] = useState<any[]>([]);

  useEffect(() => {
    // Simulamos la respuesta que vendría del servicio con el Bearer Token
    setPartidos([
      { id: 1, local: "Colombia", visitante: "Brasil", golesLocal: 2, golesVisitante: 1, estado: "Finalizado" },
      { id: 2, local: "Argentina", visitante: "Francia", golesLocal: 3, golesVisitante: 2, estado: "Finalizado" },
      { id: 3, local: "España", visitante: "Alemania", golesLocal: 1, golesVisitante: 1, estado: "En Curso" }
    ]);

    setPosiciones([
      { puesto: 1, equipo: "Colombia", pj: 3, pg: 3, pe: 0, pp: 0, pts: 9 },
      { puesto: 2, equipo: "Argentina", pj: 3, pg: 2, pe: 0, pp: 1, pts: 6 },
      { puesto: 3, equipo: "Brasil", pj: 3, pg: 1, pe: 0, pp: 2, pts: 3 },
      { puesto: 4, equipo: "Francia", pj: 3, pg: 0, pe: 0, pp: 3, pts: 0 }
    ]);

    setGanadores([
      { torneo: "Mundial 2026", campeon: "Colombia", subcampeon: "Argentina", botaOro: "James Rodríguez" }
    ]);
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Resultados Mundial</h1>
      <hr />

      {/* SECCIÓN 1: PARTIDOS EN VIVO Y RECIENTES */}
      <h2>⚽ Partidos y Equipos</h2>
      <table border={1} cellPadding={8} style={{ width: "100%", marginBottom: "30px", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ backgroundColor: "#f2f2f2" }}>
            <th>Equipo Local</th>
            <th>Resultado</th>
            <th>Equipo Visitante</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {partidos.map((partido) => (
            <tr key={partido.id} style={{ textAlign: "center" }}>
              <td><strong>{partido.local}</strong></td>
              <td>{partido.golesLocal} - {partido.golesVisitante}</td>
              <td><strong>{partido.visitante}</strong></td>
              <td style={{ color: partido.estado === "En Curso" ? "green" : "black" }}>
                {partido.estado}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* SECCIÓN 2: TABLA DE POSICIONES */}
      <h2>📊 Tabla de Posiciones</h2>
      <table border={1} cellPadding={8} style={{ width: "100%", marginBottom: "30px", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ backgroundColor: "#f2f2f2" }}>
            <th>Puesto</th>
            <th>Equipo</th>
            <th>PJ</th>
            <th>PG</th>
            <th>PE</th>
            <th>PP</th>
            <th>Puntos</th>
          </tr>
        </thead>
        <tbody>
          {posiciones.map((pos) => (
            <tr key={pos.puesto} style={{ textAlign: "center" }}>
              <td>{pos.puesto}</td>
              <td style={{ textAlign: "left" }}><strong>{pos.equipo}</strong></td>
              <td>{pos.pj}</td>
              <td>{pos.pg}</td>
              <td>{pos.pe}</td>
              <td>{pos.pp}</td>
              <td><strong>{pos.pts}</strong></td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* SECCIÓN 3: HISTORIAL DE GANADORES */}
      <h2>🏆 Cuadro de Ganadores</h2>
      <table border={1} cellPadding={8} style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ backgroundColor: "#f2f2f2" }}>
            <th>Torneo</th>
            <th>Campeón</th>
            <th>Subcampeón</th>
            <th>Bota de Oro</th>
          </tr>
        </thead>
        <tbody>
          {ganadores.map((ganador, index) => (
            <tr key={index} style={{ textAlign: "center" }}>
              <td>{ganador.torneo}</td>
              <td style={{ color: "gold", background: "#222" }}><strong>{ganador.campeon}</strong></td>
              <td>{ganador.subcampeon}</td>
              <td>{ganador.botaOro}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}