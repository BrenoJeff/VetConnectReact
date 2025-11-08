import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Legend,
} from "recharts";

export default function App() {
  const [theme, setTheme] = useState("light");
  const [fontSize, setFontSize] = useState(16);
  const [activeMenu, setActiveMenu] = useState("Agenda");

  // Agenda
  const [agenda, setAgenda] = useState([
    { id: 1, paciente: "Rex", horario: "09:00", servico: "Consulta Geral", status: "Confirmado" },
    { id: 2, paciente: "Mimi", horario: "10:30", servico: "Vacinação", status: "Pendente" },
    { id: 3, paciente: "Thor", horario: "11:15", servico: "Cirurgia", status: "Confirmado" },
  ]);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalData, setModalData] = useState({ id: null, paciente: "", horario: "", servico: "", status: "Pendente" });

  const financeiroData = [
    { id: 1, paciente: "Rex", servico: "Consulta Geral", valor: 150, pago: 150, status: "Pago" },
    { id: 2, paciente: "Mimi", servico: "Vacinação", valor: 80, pago: 0, status: "Pendente" },
    { id: 3, paciente: "Thor", servico: "Cirurgia", valor: 500, pago: 300, status: "Parcial" },
    { id: 4, paciente: "Luna", servico: "Consulta Geral", valor: 120, pago: 120, status: "Pago" },
  ];

  const openAddModal = () => {
    setModalData({ id: null, paciente: "", horario: "", servico: "", status: "Pendente" });
    setModalOpen(true);
  };

  const openEditModal = (consulta) => {
    setModalData(consulta);
    setModalOpen(true);
  };

  const handleSaveConsulta = (e) => {
    e.preventDefault();
    if (!modalData.paciente || !modalData.horario || !modalData.servico) return;
    if (modalData.id) {
      setAgenda(agenda.map(a => (a.id === modalData.id ? modalData : a)));
    } else {
      setAgenda([...agenda, { ...modalData, id: Date.now() }]);
    }
    setModalOpen(false);
  };

  const handleDeleteConsulta = (id) => setAgenda(agenda.filter(a => a.id !== id));

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");
  const changeFontSize = (e) => setFontSize(parseInt(e.target.value));

  // ---------- Estilos Dinâmicos ----------
  const colorsText = theme === "light" ? "#111827" : "#F3F4F6";
  const colorsBg = theme === "light" ? "#F9FAFB" : "#1F2937";
  const cardBg = theme === "light" ? "#FFFFFF" : "#374151";
  const headerBg = theme === "light" ? "#10B981" : "#059669";
  const sidebarBg = theme === "light" ? "#059669" : "#065F46";
  const sidebarHover = theme === "light" ? "#10B981" : "#047857";

  const statusColors = {
    Confirmado: "#059669",
    Pendente: "#D97706",
    Cancelado: "#DC2626",
    Pago: "#059669",
    Parcial: "#D97706",
    PendenteF: "#DC2626",
  };

  const statusCounts = {
    Pago: financeiroData.filter(f => f.status === "Pago").length,
    Parcial: financeiroData.filter(f => f.status === "Parcial").length,
    Pendente: financeiroData.filter(f => f.status === "Pendente").length,
  };

  const colorsChart = theme === "light"
    ? { pago: "#10B981", parcial: "#F59E0B", pendente: "#EF4444" }
    : { pago: "#34D399", parcial: "#FBBF24", pendente: "#F87171" };

  const pieData = [
    { name: "Pago", value: statusCounts.Pago, color: colorsChart.pago },
    { name: "Parcial", value: statusCounts.Parcial, color: colorsChart.parcial },
    { name: "Pendente", value: statusCounts.Pendente, color: colorsChart.pendente },
  ];

  const barData = [
    { name: "Pago", count: statusCounts.Pago, color: colorsChart.pago },
    { name: "Parcial", count: statusCounts.Parcial, color: colorsChart.parcial },
    { name: "Pendente", count: statusCounts.Pendente, color: colorsChart.pendente },
  ];

  // ---------- Renders ----------
  const renderAgenda = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold" style={{ color: colorsText }}>Agenda de Consultas</h2>
        <button onClick={openAddModal} className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors">Adicionar Consulta</button>
      </div>
      <div className="overflow-x-auto rounded-xl shadow-lg">
        <table className="min-w-full border-collapse" style={{ backgroundColor: cardBg }}>
          <thead style={{ backgroundColor: sidebarBg, color: "#fff" }}>
            <tr>
              <th className="py-3 px-6 text-left">Paciente</th>
              <th className="py-3 px-6 text-left">Horário</th>
              <th className="py-3 px-6 text-left">Serviço</th>
              <th className="py-3 px-6 text-left">Status</th>
              <th className="py-3 px-6 text-center">Ações</th>
            </tr>
          </thead>
          <tbody>
            {agenda.map(a => (
              <motion.tr key={a.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} whileHover={{ scale: 1.01 }} className="border-b">
                <td className="py-3 px-6" style={{ color: colorsText }}>{a.paciente}</td>
                <td className="py-3 px-6" style={{ color: colorsText }}>{a.horario}</td>
                <td className="py-3 px-6" style={{ color: colorsText }}>{a.servico}</td>
                <td className="py-3 px-6 font-semibold" style={{ color: statusColors[a.status] }}>{a.status}</td>
                <td className="py-3 px-6 text-center space-x-2">
                  <button onClick={() => openEditModal(a)} className="px-2 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm">Editar</button>
                  <button onClick={() => handleDeleteConsulta(a.id)} className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm">Excluir</button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderAgendar = () => (
    <div className="max-w-md" style={{ backgroundColor: cardBg, padding: "1.5rem", borderRadius: "1rem", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
      <h2 className="text-2xl font-bold mb-4" style={{ color: colorsText }}>Agendar Nova Consulta</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const form = e.target;
          const novaConsulta = { id: Date.now(), paciente: form.paciente.value, horario: form.horario.value, servico: form.servico.value, status: "Pendente" };
          setAgenda([...agenda, novaConsulta]);
          form.reset();
          setActiveMenu("Agenda");
        }}
        className="flex flex-col gap-3"
      >
        <input name="paciente" type="text" placeholder="Paciente" className="p-2 rounded-lg border border-gray-300 focus:ring-emerald-400" required />
        <input name="horario" type="time" className="p-2 rounded-lg border border-gray-300 focus:ring-emerald-400" required />
        <input name="servico" type="text" placeholder="Serviço" className="p-2 rounded-lg border border-gray-300 focus:ring-emerald-400" required />
        <button type="submit" className="bg-emerald-600 text-white py-2 rounded-lg hover:bg-emerald-700 transition-colors">Agendar</button>
      </form>
    </div>
  );

  const renderFinanceiro = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold" style={{ color: colorsText }}>Financeiro</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div style={{ backgroundColor: cardBg, padding: "1rem", borderRadius: "1rem", boxShadow: "0 4px 12px rgba(0,0,0,0.05)" }}>
          <h3 className="text-lg font-semibold mb-2" style={{ color: colorsText }}>Status de Pagamento (Pizza)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80}>
                {pieData.map((entry, index) => <Cell key={index} fill={entry.color} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div style={{ backgroundColor: cardBg, padding: "1rem", borderRadius: "1rem", boxShadow: "0 4px 12px rgba(0,0,0,0.05)" }}>
          <h3 className="text-lg font-semibold mb-2" style={{ color: colorsText }}>Status de Pagamento (Barra)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barData}>
              <XAxis dataKey="name" stroke={colorsText} />
              <YAxis stroke={colorsText} />
              <Tooltip />
              <Legend />
              {barData.map((entry, i) => <Bar key={i} dataKey="count" fill={entry.color} />)}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  const renderConfiguracoes = () => (
    <div className="max-w-md" style={{ backgroundColor: cardBg, padding: "1.5rem", borderRadius: "1rem", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
      <h2 className="text-2xl font-bold mb-4" style={{ color: colorsText }}>Configurações</h2>
      <div className="flex flex-col gap-3">
        <label style={{ color: colorsText }}>Tema:</label>
        <button onClick={toggleTheme} className="px-4 py-2 bg-emerald-600 text-white rounded hover:bg-emerald-700 transition-colors">{theme === "light" ? "Mudar para Escuro" : "Mudar para Claro"}</button>
      </div>
      <div className="flex flex-col gap-2 mt-4">
        <label style={{ color: colorsText }}>Tamanho da Fonte:</label>
        <input type="range" min="12" max="24" value={fontSize} onChange={changeFontSize} />
        <span style={{ color: colorsText }}>{fontSize}px</span>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeMenu) {
      case "Agenda": return renderAgenda();
      case "Agendar": return renderAgendar();
      case "Financeiro": return renderFinanceiro();
      case "Configurações": return renderConfiguracoes();
      default: return null;
    }
  };

  return (
    <div style={{ backgroundColor: colorsBg, minHeight: "100vh", fontSize: `${fontSize}px`, color: colorsText }}>
      {/* Header */}
      <header style={{ backgroundColor: headerBg, color: "#fff", padding: "1rem 2rem", display: "flex", justifyContent: "space-between", alignItems: "center", fontWeight: "bold", fontSize: "1.5rem" }}>
        VetConnect
        <a href="mailto:breno.souza2877@unisantanna.edu.br" style={{ backgroundColor: "#fff", color: headerBg, padding: "0.5rem 1rem", borderRadius: "0.5rem", fontWeight: "bold", textDecoration: "none" }}>Contate-me</a>
      </header>

      <div style={{ display: "flex", flex: 1, padding: "1rem" }}>
        {/* Sidebar */}
        <aside style={{ width: "16rem", backgroundColor: sidebarBg, color: "#fff", borderRadius: "0.5rem", padding: "1rem" }}>
          <h2 style={{ fontWeight: "bold", marginBottom: "1rem" }}>Menu</h2>
          {["Agenda", "Agendar", "Financeiro", "Configurações"].map((item) => (
            <motion.button
              key={item}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveMenu(item)}
              style={{
                width: "100%",
                padding: "0.5rem 0",
                borderRadius: "0.5rem",
                marginBottom: "0.5rem",
                backgroundColor: activeMenu === item ? sidebarHover : "transparent",
                color: "#fff",
                fontWeight: activeMenu === item ? "bold" : "normal",
                cursor: "pointer",
              }}
            >
              {item}
            </motion.button>
          ))}
        </aside>

        {/* Conteúdo */}
        <main style={{ flex: 1, padding: "2rem" }}>{renderContent()}</main>
      </div>
    </div>
  );
}
