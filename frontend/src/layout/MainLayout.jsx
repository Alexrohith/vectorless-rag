import GlassCard from "../components/GlassCard";

export default function MainLayout({ children, rightPanel }) {
  return (
    <div className="h-screen w-screen flex p-6 gap-6">

      {/* LEFT - CHAT */}
      <div className="flex-1 flex flex-col gap-4">
        {children}
      </div>

      {/* RIGHT - SOURCES PANEL */}
      <div className="w-[320px] hidden lg:block">
        <GlassCard className="h-full overflow-y-auto">
          {rightPanel || <p className="text-white/60">No sources yet</p>}
        </GlassCard>
      </div>

    </div>
  );
}