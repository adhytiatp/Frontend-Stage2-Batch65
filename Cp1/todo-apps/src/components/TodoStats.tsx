import { Activity, CircleCheckBig, Clock3, Layers3, type LucideIcon } from "lucide-react";
import { useTodos } from "../context/TodoContext";
import { Card, CardContent } from "./ui/card";

interface StatsItem {
  key: "active" | "completed" | "completionRate" | "total";
  label: string;
  icon: LucideIcon;
  accent: string;
  suffix?: string;
}

const statsConfig: StatsItem[] = [
  {
    key: "active",
    label: "Tugas aktif",
    icon: Clock3,
    accent: "from-amber-100 to-orange-50 text-amber-700",
  },
  {
    key: "completed",
    label: "Selesai",
    icon: CircleCheckBig,
    accent: "from-emerald-100 to-green-50 text-emerald-700",
  },
  {
    key: "completionRate",
    label: "Progress",
    icon: Activity,
    accent: "from-sky-100 to-cyan-50 text-sky-700",
    suffix: "%",
  },
  {
    key: "total",
    label: "Semua item",
    icon: Layers3,
    accent: "from-slate-100 to-slate-50 text-slate-700",
  },
];

export function TodoStats() {
  const { summary } = useTodos();

  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {statsConfig.map((item) => {
        const Icon = item.icon;

        return (
          <Card
            key={item.key}
            className="border-white/70 bg-white/80 shadow-lg shadow-slate-200/50 backdrop-blur"
          >
            <CardContent className="flex items-center gap-4 p-5">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${item.accent}`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm text-slate-500">{item.label}</p>
                <p className="mt-1 text-2xl font-semibold text-slate-950">
                  {summary[item.key]}
                  {item.suffix ?? ""}
                </p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </section>
  );
}
