import { useEffect, useState } from "react";
import {
  ShieldCheck,
  Clock3,
  Bell,
  Search,
  UserCircle,
} from "lucide-react";

export default function Navbar() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      setTime(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };

    updateClock();

    const interval = setInterval(updateClock, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <header className="h-14 bg-[#030810]/95 backdrop-blur-xl border-b border-cyan-500/15 flex items-center justify-between px-6">

      {/* Left */}

      <div>

        <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
          Cyber Network Navigation Simulator
        </h1>

        <p className="text-sm text-gray-400 mt-1">
          BFS • DFS • Dijkstra Visualization
        </p>

      </div>

      {/* Right */}

      <div className="flex items-center gap-5">

        {/* Search */}

        <div className="hidden lg:flex items-center gap-2 bg-[#10192d] border border-cyan-500/20 rounded-xl px-4 py-2">

          <Search
            size={18}
            className="text-cyan-400"
          />

          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none text-sm placeholder:text-gray-500"
          />

        </div>

        {/* Clock */}

        <div className="flex items-center gap-2 bg-[#10192d] px-4 py-2 rounded-xl border border-cyan-500/20">

          <Clock3
            size={18}
            className="text-cyan-400"
          />

          <span className="font-mono">
            {time}
          </span>

        </div>

        {/* Status */}

        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-green-500/10 border border-green-500/30">

          <ShieldCheck
            size={18}
            className="text-green-400"
          />

          <span className="text-green-400 font-semibold">
            ONLINE
          </span>

        </div>

        <button className="w-11 h-11 rounded-xl bg-[#10192d] border border-cyan-500/20 hover:bg-cyan-500/10 transition">
          <Bell className="mx-auto text-cyan-400" />
        </button>

        <button className="w-11 h-11 rounded-full bg-cyan-500/10 border border-cyan-500/30">
          <UserCircle
            className="mx-auto text-cyan-300"
            size={28}
          />
        </button>

      </div>

    </header>
  );
}
