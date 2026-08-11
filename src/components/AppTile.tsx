import type { Project } from "@/data/site";

export default function AppTile({
  project,
  size = "lg",
}: {
  project: Project;
  size?: "lg" | "sm";
}) {
  const [a, b] = project.colors;
  const dim = size === "lg" ? "size-16 sm:size-[4.5rem]" : "size-12";
  const type = size === "lg" ? "text-[2rem] sm:text-[2.25rem]" : "text-[1.4rem]";

  return (
    <div
      className={`relative ${dim} shrink-0 overflow-hidden rounded-[28%] shadow-[0_10px_30px_-12px_rgba(0,0,0,0.9)] ring-1 ring-white/12`}
      style={{ background: `linear-gradient(145deg, ${a}, ${b})` }}
      aria-hidden
    >
      <span
        className="absolute inset-0 opacity-45"
        style={{
          background:
            "radial-gradient(120% 80% at 22% 8%, rgba(255,255,255,0.55), transparent 55%)",
        }}
      />
      <span
        className="absolute inset-0 opacity-25"
        style={{
          background:
            "radial-gradient(90% 70% at 85% 105%, rgba(0,0,0,0.7), transparent 60%)",
        }}
      />
      <span
        className={`serif-accent absolute inset-0 flex items-center justify-center ${type} leading-none drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]`}
        style={{ color: project.markColor ?? "rgba(255,255,255,0.95)" }}
      >
        {project.mark}
      </span>
    </div>
  );
}
