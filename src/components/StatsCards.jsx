import {
  Cpu,
  Network,
  Route,
  ShieldCheck,
} from "lucide-react";

import { motion } from "framer-motion";

const cards = [
  {
    title: "Devices",
    value: 6,
    icon: Cpu,
    color: "text-cyan-400",
  },
  {
    title: "Connections",
    value: 7,
    icon: Network,
    color: "text-green-400",
  },
  {
    title: "Algorithms",
    value: 3,
    icon: Route,
    color: "text-yellow-400",
  },
  {
    title: "Status",
    value: "ONLINE",
    icon: ShieldCheck,
    color: "text-red-400",
  },
];

export default function StatsCards() {
  return (
    <div className="grid grid-cols-4 gap-6">

      {cards.map((card, index) => {
        const Icon = card.icon;

        return (
          <motion.div
            key={index}
            whileHover={{
              scale: 1.05,
            }}
            className="card p-6 cursor-pointer"
          >
            <div className="flex justify-between items-center">

              <div>

                <p className="text-gray-400 text-sm">
                  {card.title}
                </p>

                <h2 className="text-4xl font-bold mt-3">
                  {card.value}
                </h2>

              </div>

              <div
                className={`w-16 h-16 rounded-2xl bg-black/30 flex items-center justify-center ${card.color}`}
              >
                <Icon size={34} />
              </div>

            </div>

          </motion.div>
        );
      })}

    </div>
  );
}