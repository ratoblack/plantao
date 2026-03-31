import { Calendar, MapPin, Info } from "lucide-react";
import eventMap from "@/assets/event-map.png";

const EventDescription = () => {
  return (
    <div className="space-y-8">

      <div className="rounded-lg overflow-hidden border border-border">
        <img
          src={eventMap}
          alt="Mapa do evento com setores"
          className="w-full h-auto"
          loading="lazy"
          width={800}
          height={600}
        />
      </div>

      <div className="space-y-6">
        <div>
          <h2 className="text-lg font-bold text-foreground mb-2">FRONT</h2>
          <ul className="space-y-1 text-sm text-foreground">
            <li>• Acesso a frente do palco</li>
            <li>• Banheiros, bares, pontos de alimentação e ativações</li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-bold text-foreground mb-2">FRONT BOLADÃO:</h2>
          <ul className="space-y-1 text-sm text-foreground">
            <li>• Entrada exclusiva</li>
            <li>• Banheiro exclusivo</li>
            <li>• Brindes exclusivos</li>
            <li>• Desconto em produtos oficiais</li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-bold text-foreground mb-2">AREA VIP: Pra quem quer curtir e ficar suave</h2>
          <ul className="space-y-1 text-sm text-foreground">
            <li>• Banheiro exclusivo</li>
            <li>• Pontos de Alimentação exclusivos</li>
            <li>• Comfort zone</li>
            <li>• Acesso ao front</li>
          </ul>
        </div>
      </div>

    </div>
  );
};

export default EventDescription;
