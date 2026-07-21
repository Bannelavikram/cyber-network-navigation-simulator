import {
  LayoutDashboard,
  Network,
  Route,
  BarChart3,
  Info,
  Shield,
  Wifi,
} from "lucide-react";

const menu = [
  { icon: LayoutDashboard, title: "Dashboard" },
  { icon: Network, title: "Network" },
  { icon: Route, title: "Algorithms" },
  { icon: BarChart3, title: "Statistics" },
  { icon: Info, title: "About" },
];

export default function Sidebar() {
  return (
    <aside className="w-56 bg-[#030810] border-r border-cyan-500/15 flex flex-col">

      {/* Logo */}
      <div className="h-24 flex flex-col justify-center items-center border-b border-cyan-500/20">

        <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center shadow-[0_0_20px_rgba(0,245,255,.35)]">
          <Shield className="text-cyan-400" size={30} />
        </div>

        <h1 className="mt-3 text-2xl font-bold text-cyan-300">
          Cyber SIM
        </h1>

        <p className="text-xs text-gray-400">
          Network Navigation
        </p>

      </div>

      {/* Navigation */}

      <div className="flex-1 px-5 py-6">

        <p className="uppercase text-gray-500 text-xs tracking-widest mb-4">
          Navigation
        </p>

        {menu.map((item, index) => {
          const Icon = item.icon;

          return (
            <button
              key={index}
              className="flex items-center gap-4 w-full px-4 py-3 mb-3 rounded-xl text-gray-300 hover:bg-cyan-500/10 hover:text-cyan-400 transition duration-300"
            >
              <Icon size={20} />
              <span>{item.title}</span>
            </button>
          );
        })}
      </div>

      {/* Bottom */}

      <div className="border-t border-cyan-500/20 p-5">

        <div className="flex items-center gap-3">

          <div className="w-11 h-11 rounded-xl bg-green-500/10 flex items-center justify-center border border-green-400/30">

            <Wifi className="text-green-400" size={22} />

          </div>

          <div>

            <p className="text-sm font-semibold text-green-400">
              Network Status
            </p>

            <p className="text-xs text-gray-400">
              Connected
            </p>

          </div>

        </div>

      </div>

    </aside>
  );
}
