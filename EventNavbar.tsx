import { Search, MapPin, Menu } from "lucide-react";
import { Input } from "@/components/ui/input";

const EventNavbar = () => {
  return (
    <nav className="w-full text-white" style={{ background: 'linear-gradient(90deg, hsl(25, 95%, 50%), hsl(20, 95%, 38%))' }}>
      <div className="flex items-center justify-between px-4 py-2.5">
        <div className="text-xl font-bold tracking-tight shrink-0">
          <span className="text-white/90 font-extrabold">ST</span>
        </div>

        <div className="flex-1 mx-3 max-w-[200px]">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-white/60" />
            <input
              placeholder="Buscar..."
              className="w-full pl-8 pr-3 py-1.5 text-sm rounded-md bg-white/20 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-1 focus:ring-white/40"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="p-1.5 rounded-full hover:bg-white/10 transition-colors">
            <MapPin className="h-5 w-5" />
          </button>
          <button className="p-1.5 rounded-full hover:bg-white/10 transition-colors">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default EventNavbar;
