import { useState } from "react";
import { useEffect } from "react";

export default function Vector3() {
  const [vectorInput, setVectorInput] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const parts = vectorInput.split(",").map((v) => Number(v.trim()));

      if (parts.length !== 3 || parts.some((v) => Number.isNaN(v))) {
        setStatus("Formato inválido. Usa algo como 0,0,0");
        return;
      }

      const payload = {
        x: parts[0],
        y: parts[1],
        z: parts[2],
        timestamp: Date.now(),
        dispositivo: "website"
      };

      const response = await fetch(
        "https://playground-et-default-rtdb.firebaseio.com/positions.json",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(payload)
        }
      );

      if (!response.ok) {
        throw new Error(`Error HTTP: ${response.status}`);
      }

      const data = await response.json();

      console.log("Guardado en Firebase:", data);
      setStatus(`Guardado correctamente. ID: ${data.name}`);
      setVectorInput("");
    } catch (error) {
      console.error("Error al guardar:", error);
      setStatus("No se pudo guardar en Firebase");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Agregar Vector3</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Ej: 0,0,0"
          value={vectorInput}
          onChange={(e) => setVectorInput(e.target.value)}
        />

        <button type="submit">Guardar</button>
      </form>

      {status && <p>{status}</p>}

      <div>
        <Table></Table>
      </div>
    </div>
    
  );
}

export function Table() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("https://playground-et-default-rtdb.firebaseio.com/positions.json")
      .then((res) => res.json())
      .then((json) => {
        if (!json) return;

        // Convertir objeto → array
        const arrayData = Object.entries(json).map(([key, value]) => ({
          id: key,
          ...value
        }));

        setData(arrayData);
      })
      .catch((err) => console.error("Error:", err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Tabla de posiciones</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>#</th>
            <th>ID</th>
            <th>Dispositivo</th>
            <th>Timestamp</th>
            <th>X</th>
            <th>Y</th>
            <th>Z</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item, index) => (
            <tr key={item.id}>
              <td>{index + 1}</td>
              <td>{item.id}</td>
              <td>{item.dispositivo}</td>
              <td>
                {item.timestamp
                  ? new Date(item.timestamp).toLocaleString()
                  : "N/A"}
              </td>
              <td>{item.x}</td>
              <td>{item.y}</td>
              <td>{item.z}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}