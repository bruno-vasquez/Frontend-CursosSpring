import { useEffect, useState } from "react";
import { apiGet, apiSend } from "../api/api";

const emptyForm = { id: null, nombre: "", telefono: "", correo: "", direccion: "" };

export default function Clientes() {
  const [clientes, setClientes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [formulario, setFormulario] = useState(emptyForm);

  const cargar = async () => {
    try {
      const data = await apiGet("/clientes");
      setClientes(data);
    } catch (e) {
      console.error(e);
      alert("Error cargando clientes");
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
    const path = formulario.id ? `/clientes/${formulario.id}` : "/clientes";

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
    if (!window.confirm("¿Seguro que desea eliminar este cliente?")) return;
    try {
      await apiSend(`/clientes/${id}`, "DELETE");
      cargar();
    } catch (err) {
      console.error(err);
      alert("Error eliminando:\n" + err.message);
    }
  };

  const seleccionarParaEditar = (c) => setFormulario({ ...c });

  if (cargando) return <h2>Cargando clientes...</h2>;

  return (
    <div style={{ display: "grid", gridTemplateColumns: "340px 1fr", gap: 20 }}>
      <div style={{ padding: 15, border: "1px solid #ddd", borderRadius: 10, height: "fit-content" }}>
        <h3>{formulario.id ? "Editar cliente" : "Añadir nuevo cliente"}</h3>

        <form onSubmit={guardar} style={{ display: "grid", gap: 10 }}>
          <input name="nombre" placeholder="Nombre" value={formulario.nombre} onChange={manejarCambio} required />
          <input name="telefono" placeholder="Teléfono" value={formulario.telefono} onChange={manejarCambio} />
          <input name="correo" placeholder="Correo (puede ser vacío)" value={formulario.correo} onChange={manejarCambio} />
          <input name="direccion" placeholder="Dirección" value={formulario.direccion} onChange={manejarCambio} />

          <button type="submit">
            {formulario.id ? "Actualizar cambios" : "Guardar cliente"}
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
          Gestión de clientes
        </h1>

        <table border="1" style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
          <thead style={{ backgroundColor: "#34495e", color: "white" }}>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Teléfono</th>
              <th>Correo</th>
              <th>Dirección</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {clientes.map((c) => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td>{c.nombre}</td>
                <td>{c.telefono || <i>—</i>}</td>
                <td>{c.correo || <i>—</i>}</td>
                <td>{c.direccion || <i>—</i>}</td>
                <td>
                  <button onClick={() => seleccionarParaEditar(c)}>Editar</button>{" "}
                  <button onClick={() => eliminar(c.id)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
