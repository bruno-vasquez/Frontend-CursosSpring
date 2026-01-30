import { useEffect, useState } from "react";
import { apiGet, apiSend } from "../api/api";

const emptyForm = { id: null, nombre: "", telefono: "" };

export default function Tecnicos() {
  const [tecnicos, setTecnicos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [formulario, setFormulario] = useState(emptyForm);

  const cargar = async () => {
    try {
      const data = await apiGet("/tecnicos");
      setTecnicos(data);
    } catch (e) {
      console.error(e);
      alert("Error cargando técnicos");
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  const manejarCambio = (e) => {
    const { name, value } = e.target;
    setFormulario({ ...formulario, [name]: value });
  };

  const guardar = async (e) => {
    e.preventDefault();

    const metodo = formulario.id ? "PUT" : "POST";
    const path = formulario.id ? `/tecnicos/${formulario.id}` : "/tecnicos";

    try {
      await apiSend(path, metodo, formulario);
      alert("Operación exitosa");
      setFormulario(emptyForm);
      cargar();
    } catch (err) {
      console.error(err);
      alert("Error guardando:\n" + err.message);
    }
  };

  const eliminar = async (id) => {
    if (!window.confirm("¿Seguro que desea eliminar este técnico?")) return;
    try {
      await apiSend(`/tecnicos/${id}`, "DELETE");
      cargar();
    } catch (err) {
      console.error(err);
      alert("Error eliminando:\n" + err.message);
    }
  };

  const seleccionarParaEditar = (t) => {
    setFormulario({
      id: t.id,
      nombre: t.nombre ?? "",
      telefono: t.telefono ?? "",
    });
  };

  if (cargando) return <h2>Cargando técnicos...</h2>;

  return (
    <div style={{ display: "grid", gridTemplateColumns: "340px 1fr", gap: 20 }}>
      <div
        style={{
          padding: 15,
          border: "1px solid #ddd",
          borderRadius: 10,
          height: "fit-content",
        }}
      >
        <h3>{formulario.id ? "Editar técnico" : "Añadir nuevo técnico"}</h3>

        <form onSubmit={guardar} style={{ display: "grid", gap: 10 }}>
          <input
            name="nombre"
            placeholder="Nombre"
            value={formulario.nombre}
            onChange={manejarCambio}
            required
          />

          <input
            name="telefono"
            placeholder="Teléfono"
            value={formulario.telefono}
            onChange={manejarCambio}
          />

          <button type="submit">
            {formulario.id ? "Actualizar cambios" : "Guardar técnico"}
          </button>

          {formulario.id && (
            <button type="button" onClick={() => setFormulario(emptyForm)}>
              Cancelar edición
            </button>
          )}
        </form>
      </div>

      <div>
        <h1 style={{ backgroundColor: "#34495e", color: "white", padding: 10 }}>
          Gestión de técnicos
        </h1>

        <table
          border="1"
          style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}
        >
          <thead style={{ backgroundColor: "#34495e", color: "white" }}>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Teléfono</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {tecnicos.map((t) => (
              <tr key={t.id}>
                <td>{t.id}</td>
                <td>{t.nombre}</td>
                <td>{t.telefono || <i>—</i>}</td>
                <td>
                  <button onClick={() => seleccionarParaEditar(t)}>Editar</button>{" "}
                  <button onClick={() => eliminar(t.id)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
