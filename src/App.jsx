import { useState } from "react";
import Nav from "./components/Nav";
import Clientes from "./pages/Clientes";
import Tecnicos from "./pages/Tecnicos";
import Tickets from "./pages/Tickets";

export default function App() {
  const [tab, setTab] = useState("clientes");

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <Nav tab={tab} setTab={setTab} />

      {tab === "clientes" && <Clientes />}
      {tab === "tecnicos" && <Tecnicos />}
      {tab === "tickets" && <Tickets />}
    </div>
  );
}
