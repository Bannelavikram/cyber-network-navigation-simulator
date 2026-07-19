import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";

export default function App() {
  return (
    <div className="flex h-screen bg-[#050816] text-white overflow-hidden">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <Navbar />

        <main className="flex-1 overflow-y-auto bg-gradient-to-br from-[#050816] via-[#081124] to-[#0B1830]">
          <Dashboard />
        </main>
      </div>
    </div>
  );
}