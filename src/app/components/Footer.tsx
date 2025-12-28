import { Mail, Phone, Facebook, Twitter, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-white border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="mb-4" style={{ fontWeight: 700, color: '#50C878' }}>PoolProLeague</h3>
            <p className="text-sm text-muted-foreground">
              The premier professional pool tournament platform. Join the league and compete for glory.
            </p>
          </div>
          
          <div>
            <h4 className="mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                <Mail className="w-4 h-4" />
                <span>info.poolproleague@gmail.com</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                <Phone className="w-4 h-4" />
                <span>+27 77 443 6682</span>
              </div>
            </div>
          </div>
          

        </div>
        
        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} PoolProLeague. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
