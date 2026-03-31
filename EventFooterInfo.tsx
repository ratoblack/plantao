import { MapPin, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import producerLogo from "@/assets/producer-logo.png";

const EventFooterInfo = () => {
  return (
    <div className="space-y-6">
      <div className="bg-card rounded-xl border border-border p-5">
        <div className="flex items-center gap-4">
          <img src={producerLogo} alt="30praum" className="w-12 h-12 rounded-full object-cover" />
          <div>
            <p className="text-xs text-muted-foreground">Produzido por:</p>
            <p className="font-semibold text-foreground">30praum</p>
            <a href="#" className="text-xs text-primary hover:underline">Mais eventos do produtor</a>
          </div>
        </div>
      </div>

      <div className="bg-card rounded-xl border border-border p-5">
        <div className="flex items-start gap-3 mb-3">
          <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
          <div>
            <p className="text-xs text-muted-foreground">Local do evento:</p>
            <p className="font-semibold text-foreground">Marina Park</p>
            <p className="text-sm text-muted-foreground mt-1">Rua Adolfo Caminha, 300 - Centro, Fortaleza, CE - 60055-030</p>
            <a href="#" className="text-xs text-primary hover:underline">Mais eventos neste local</a>
          </div>
        </div>
        <Button variant="outline" size="sm" className="w-full mt-2" asChild>
          <a href="https://maps.google.com/?q=Marina+Park+Fortaleza" target="_blank" rel="noopener noreferrer">
            <ExternalLink className="h-3.5 w-3.5 mr-1" />
            Ver local
          </a>
        </Button>
      </div>
    </div>
  );
};

export default EventFooterInfo;
