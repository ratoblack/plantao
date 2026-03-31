import { useState } from "react";
import { Heart, Calendar, MapPin, Clock, User } from "lucide-react";
import eventBanner from "@/assets/event-banner.png";

const EventHero = () => {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="w-full">
      <div className="w-full">
        <img
          src={eventBanner}
          alt="Plantão 2026 - Banner do evento"
          className="w-full h-auto object-cover"
          width={1920}
          height={640}
        />
      </div>

      <div className="bg-card px-5 py-5">
        <div className="flex items-start justify-between mb-1">
          <h1 className="text-xl font-bold text-foreground">PLANTÃO 2026.</h1>
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className="p-1.5 rounded-full hover:bg-muted transition-colors"
            aria-label="Favoritar evento"
          >
            <Heart
              className={`h-5 w-5 transition-colors ${isFavorite ? "fill-primary text-primary" : "text-muted-foreground"}`}
            />
          </button>
        </div>

        <div className="space-y-2.5 text-sm mt-3">
          <div className="flex items-center gap-2.5 text-foreground">
            <Calendar className="h-4 w-4 text-muted-foreground shrink-0" />
            <span>25 de abril de 2026</span>
          </div>
          <div className="flex items-start gap-2.5 text-muted-foreground">
            <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
            <span>Marina Park - Rua Adolfo Caminha, 300 - Centro, Fortaleza, CE - 60055-030</span>
          </div>
          <div className="flex items-center gap-2.5 text-muted-foreground">
            <Clock className="h-4 w-4 shrink-0" />
            <span>15:00</span>
          </div>
          <div className="flex items-center gap-2.5 text-muted-foreground">
            <User className="h-4 w-4 shrink-0" />
            <span>Classificação 16 anos</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventHero;
