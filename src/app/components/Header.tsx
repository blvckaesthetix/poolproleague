import { Trophy } from "lucide-react";
import Logo from "./assets/logopool.png";

export function Header() {
  return (
    <header className="w-full bg-white border-b border-border sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12">
              <img src={Logo} alt="PoolProLeague" className="w-full h-full object-contain rounded-md" />
            </div>
            <div>
              <h1 className="text-2xl tracking-tight" style={{ fontWeight: 700, color: '#50C878' }}>
                PoolProLeague
              </h1>
              <p className="text-xs text-muted-foreground">Professional Pool Tournament Platform</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
