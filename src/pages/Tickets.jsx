import { useEffect, useState } from "react";
import { apiGet, apiSend } from "../api/api";

const emptyForm = {
  id: null,
  cliente: { id: "" },
  tecnico: { id: "" },
  equipo: "",
  marca: "",
  modelo: "",
  ramGb: "",
  hdd: "",
  ssd: "",
  gpu: "",
  dvd: false,
  usuarioEquipo: "",
  contrasenaEquipo: "",
  problemaReportado: "",
  diagnostico: "",
  cotizacion: ""
};

export default function Tickets() {
  const [tickets, setTickets] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [formulario, setFormulario] = useState(emptyForm);

  const cargar = async () => {
    try {
      const data = await apiGet("/tickets");
      setTickets(data);
    } catch (e) {
      console.error(e);
      alert("Error cargando tickets");
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargar();
  }, []);

  const manejarCambio = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "cliente_id") {
      setFormulario({ ...formulario, cliente: { id: value } });
      return;
    }
    if (name === "tecnico_id") {
      setFormulario({ ...formulario, tecnico: { id: value } });
      return;
    }
    if (name === "dvd") {
      setFormulario({ ...formulario, dvd: checked });
      return;
    }

    setFormulario({ ...formulario, [name]: type === "number" ? Number(value) : value });
  };

  const guardar = async (e) => {
    e.preventDefault();
    const metodo = formulario.id ? "PUT" : "POST";
    const path = formulario.id ? `/tickets/${formulario.id}` : "/tickets";

    // asegura que cotizacion sea número o null
    const payload = {
      ...formulario,
      cotizacion: formulario.cotizacion === "" ? null : Number(formulario.cotizacion),
      cliente: { id: Number(formulario.cliente.id) },
      tecnico: { id: Number(formulario.tecnico.id) }
    };

    try {
      await apiSend(path, metodo, payload);
      alert("Operación exitosa");
      setFormulario(emptyForm);
      cargar();
    } catch (err) {
      console.error(err);
      alert("Error guardando:\n" + err.message);
    }
  };

  const eliminar = async (id) => {
    if (!window.confirm("¿Seguro que desea eliminar este ticket?")) return;
    try {
      await apiSend(`/tickets/${id}`, "DELETE");
      cargar();
    } catch (err) {
      console.error(err);
      alert("Error eliminando:\n" + err.message);
    }
  };

  const seleccionarParaEditar = (t) => {
    setFormulario({
      ...emptyForm,
      id: t.id,
      cliente: { id: t.cliente ? t.cliente.id : "" },
      tecnico: { id: t.tecnico ? t.tecnico.id : "" },
      equipo: t.equipo ?? "",
      marca: t.marca ?? "",
      modelo: t.modelo ?? "",
      ramGb: t.ramGb ?? "",
      hdd: t.hdd ?? "",
      ssd: t.ssd ?? "",
      gpu: t.gpu ?? "",
      dvd: !!t.dvd,
      usuarioEquipo: t.usuarioEquipo ?? "",
      contrasenaEquipo: t.contrasenaEquipo ?? "",
      problemaReportado: t.problemaReportado ?? "",
      diagnostico: t.diagnostico ?? "",
      cotizacion: t.cotizacion ?? ""
    });
  };

  if (cargando) return <h2>Cargando tickets...</h2>;

  return (
    <div style={{ display: "grid", gridTemplateColumns: "380px 1fr", gap: 20 }}>
      <div style={{ padding: 15, border: "1px solid #ddd", borderRadius: 10, height: "fit-content" }}>
        <h3>{formulario.id ? "Editar ticket" : "Crear ticket"}</h3>

        <form onSubmit={guardar} style={{ display: "grid", gap: 10 }}>
          <input name="cliente_id" placeholder="Cliente ID (ej: 1)" value={formulario.cliente.id} onChange={manejarCambio} required />
          <input name="tecnico_id" placeholder="Técnico ID (ej: 1)" value={formulario.tecnico.id} onChange={manejarCambio} required />

          <input name="equipo" placeholder="Equipo (Laptop/PC)" value={formulario.equipo} onChange={manejarCambio} required />
          <input name="marca" placeholder="Marca" value={formulario.marca} onChange={manejarCambio} />
          <input name="modelo" placeholder="Modelo" value={formulario.modelo} onChange={manejarCambio} />

          <input name="ramGb" placeholder="RAM (ej: 8GB)" value={formulario.ramGb} onChange={manejarCambio} />
          <input name="hdd" placeholder="HDD (ej: 1TB)" value={formulario.hdd} onChange={manejarCambio} />
          <input name="ssd" placeholder="SSD (ej: 256GB)" value={formulario.ssd} onChange={manejarCambio} />
          <input name="gpu" placeholder="GPU (ej: Integrada)" value={formulario.gpu} onChange={manejarCambio} />

          <label style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <input type="checkbox" name="dvd" checked={formulario.dvd} onChange={manejarCambio} />
            ¿Tiene DVD?
          </label>

          <input name="usuarioEquipo" placeholder="Usuario equipo" value={formulario.usuarioEquipo} onChange={manejarCambio} />
          <input name="contrasenaEquipo" placeholder="Contraseña equipo" value={formulario.contrasenaEquipo} onChange={manejarCambio} />

          <input name="problemaReportado" placeholder="Problema reportado" value={formulario.problemaReportado} onChange={manejarCambio} required />
          <input name="diagnostico" placeholder="Diagnóstico" value={formulario.diagnostico} onChange={manejarCambio} />
          <input type="number" name="cotizacion" placeholder="Cotización" value={formulario.cotizacion} onChange={manejarCambio} />

          <button type="submit">{formulario.id ? "Actualizar ticket" : "Guardar ticket"}</button>

          {formulario.id && (
            <button type="button" onClick={() => setFormulario(emptyForm)}>
              Cancelar edición
            </button>
          )}
        </form>
      </div>

      <div>
        <h1 style={{ backgroundColor: "#34495e", color: "white", padding: 10 }}>
          Gestión de tickets
        </h1>

        <table border="1" style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
          <thead style={{ backgroundColor: "#34495e", color: "white" }}>
            <tr>
              <th>ID</th>
              <th>Cliente</th>
              <th>Técnico</th>
              <th>Equipo</th>
              <th>Problema</th>
              <th>Cotización</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {tickets.map((t) => (
              <tr key={t.id}>
                <td>{t.id}</td>
                <td>{t.cliente ? `${t.cliente.id} - ${t.cliente.nombre}` : <i>—</i>}</td>
                <td>{t.tecnico ? `${t.tecnico.id} - ${t.tecnico.nombre}` : <i>—</i>}</td>
                <td>{t.equipo || <i>—</i>}</td>
                <td>{t.problemaReportado || <i>—</i>}</td>
                <td>{t.cotizacion ?? <i>—</i>}</td>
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
