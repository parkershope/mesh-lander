import { MeshLogo } from "./MeshLogo";

export function Footer() {
  return (
    <footer className="pt-12 pb-8 bg-[#fafafa] border-t border-black/[0.04]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <MeshLogo size={20} />
          <span
            className="text-[15px] font-normal text-gray-400 tracking-[-0.01em]"
            style={{ fontFamily: "Georgia, 'Playfair Display', serif" }}
          >
            Mesh
          </span>
        </div>
        <p className="text-[12px] text-gray-400">
          &copy; 2026
        </p>
      </div>
    </footer>
  );
}
