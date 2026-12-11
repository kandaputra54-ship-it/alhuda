// components/JumatOverlay.tsx
interface JumatOverlayProps {
  isVisible: boolean;
  khatib: string;
  imam: string;
}

export const JumatOverlay = ({ isVisible, khatib, imam }: JumatOverlayProps) => {
  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[250] bg-[#1a204d] flex flex-col items-center justify-center text-white p-14">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold tracking-[0.3em] text-[#FAED21] uppercase mb-2">
          Ibadah Shalat Jumat
        </h2>
        <div className="h-1 w-48 bg-[#FAED21] mx-auto" />
      </div>

      <div className="w-full max-w-5xl space-y-6">
        {/* Card Utama: Imam & Khotib */}
        <div className="bg-white/10 border-2 border-[#FAED21]/40 rounded-[3rem] p-10 text-center">
          <span className="text-2xl font-semibold uppercase tracking-[0.4em] text-[#FAED21] mb-3 block">
            Imam & Khotib
          </span>
          <h2 className="text-7xl font-black uppercase leading-tight">
            {khatib || "Khotib Terjadwal"}
          </h2>
        </div>

        {/* Card Badal (Diperbesar & Lebih Kontras) */}
        <div className="bg-white/10 border-2 border-white/25 rounded-[2.5rem] p-8 text-center max-w-3xl mx-auto">
          <span className="text-xl font-semibold uppercase tracking-[0.35em] text-[#FAED21]/90 mb-2 block">
            Badal
          </span>
          <h3 className="text-5xl font-extrabold text-white uppercase leading-tight">
            {imam || "-"}
          </h3>
        </div>
      </div>
    </div>
  );
};
