import { useState } from "react";
import { Minus, Plus, ChevronRight, ChevronDown, Settings } from "lucide-react";
import PixPaymentModal from "@/components/PixPaymentModal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";

interface LotOption {
  name: string;
  price: number;
  fee: number;
  soldOut?: boolean;
}

interface TicketCategory {
  id: string;
  name: string;
  lots: LotOption[];
}

const ticketCategories: TicketCategory[] = [
  {
    id: "front",
    name: "Front",
    lots: [
      { name: "Front [Meia] 4º Lote", price: 140.0, fee: 16.8 },
      { name: "Front [Meia Solidária (válida com 2kg de alimento)] 4º Lote", price: 145.0, fee: 17.4 },
      { name: "Front [Inteira] 4º Lote", price: 280.0, fee: 33.6 },
    ],
  },
  {
    id: "front-boladao",
    name: "Front Boladão",
    lots: [
      { name: "Front Boladão [Lote Único] 4º Lote", price: 260.0, fee: 31.2 },
    ],
  },
  {
    id: "vip",
    name: "Área VIP",
    lots: [
      { name: "Área VIP [Meia] 6º Lote", price: 335.0, fee: 40.2 },
      { name: "Área VIP [Meia Solidária (Inteira Solidária (válida com 2kg de alimento)] 6º Lote", price: 345.0, fee: 41.4 },
      { name: "Área VIP [Inteira] 6º Lote", price: 670.0, fee: 80.4 },
    ],
  },
];

const TicketSelector = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [promoCode, setPromoCode] = useState("30PRAUM");
  const [discount, setDiscount] = useState(0.5);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const updateQuantity = (lotName: string, delta: number) => {
    setQuantities((prev) => {
      const current = prev[lotName] || 0;
      const next = Math.max(0, Math.min(10, current + delta));
      return { ...prev, [lotName]: next };
    });
  };

  const getTotal = () => {
    let total = 0;
    ticketCategories.forEach((cat) => {
      cat.lots.forEach((lot) => {
        const qty = quantities[lot.name] || 0;
        total += qty * lot.price * (1 - discount);
      });
    });
    return total;
  };

  const getTotalItems = () => {
    return Object.values(quantities).reduce((sum, q) => sum + q, 0);
  };

  const applyPromo = () => {
    const code = promoCode.trim().toUpperCase();
    if (code === "30PRAUM") {
      setDiscount(0.3);
      toast({ title: "Código aplicado!", description: "Desconto de 30% aplicado com sucesso." });
    } else if (code === "PLANTAO10") {
      setDiscount(0.1);
      toast({ title: "Código aplicado!", description: "Desconto de 10% aplicado com sucesso." });
    } else {
      toast({ title: "Código inválido", description: "O código promocional não foi encontrado.", variant: "destructive" });
    }
  };

  const [showPaymentModal, setShowPaymentModal] = useState(false);

  return (
    <div className="bg-card">
      <div className="pt-8 pb-5 text-center">
        <h2 className="text-[22px] font-semibold text-muted-foreground" style={{ fontFamily: "'Segoe UI', Roboto, sans-serif" }}>
          Ingressos disponíveis
        </h2>
        <div className="mt-3 inline-flex items-center gap-1.5 bg-primary/10 text-primary px-3 py-1 rounded-full">
          <span className="text-[11px] font-bold">🔥 50% OFF</span>
          <span className="text-[10px] text-primary/70">enquanto durar o lote promocional</span>
        </div>
      </div>

      <div className="px-4 space-y-2">
        {ticketCategories.map((cat) => {
          const isExpanded = expandedId === cat.id;
          return (
            <div key={cat.id} className="border border-border rounded-lg overflow-hidden">
              <button
                onClick={() => toggleExpand(cat.id)}
                className="w-full flex items-center justify-between px-4 py-3.5 bg-card hover:bg-muted/30 transition-colors text-left"
              >
                <span className="text-[13px] font-medium text-foreground flex items-center gap-2">
                  {cat.name}
                  {cat.id === "front-boladao" && (
                    <span className="text-[9px] font-bold text-destructive bg-destructive/10 px-1.5 py-0.5 rounded">ÚLTIMO LOTE DISPONÍVEL</span>
                  )}
                </span>
                {isExpanded ? (
                  <ChevronDown className="h-4 w-4 text-primary" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-primary" />
                )}
              </button>

              {isExpanded && (
                <div className="px-4 pb-3 space-y-5 border-t border-border pt-3">
                  {cat.lots.map((lot) => {
                    const qty = quantities[lot.name] || 0;
                    return (
                      <div key={lot.name} className="flex items-center justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <p className="text-[13px] font-medium text-foreground leading-snug">{lot.name}</p>
                          <p className="text-[12px] mt-0.5 flex items-center gap-1.5 flex-wrap">
                            <span className="text-muted-foreground line-through">R$ {lot.price.toFixed(2).replace(".", ",")}</span>
                            <span className="text-primary font-bold">R$ {(lot.price * 0.5).toFixed(2).replace(".", ",")}</span>
                            <span className="text-muted-foreground/60 line-through">(+ taxa: R$ {lot.fee.toFixed(2).replace(".", ",")})</span>
                            <span className="text-[10px] text-primary font-semibold bg-primary/10 px-1.5 py-0.5 rounded">50% OFF</span>
                          </p>
                        </div>
                        <div className="shrink-0">
                          {lot.soldOut ? (
                            <span className="text-[11px] font-bold text-primary bg-primary/10 px-3 py-1 rounded">ESGOTADO</span>
                          ) : (
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => updateQuantity(lot.name, -1)}
                                className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:opacity-80 transition-opacity disabled:opacity-30"
                                disabled={qty === 0}
                              >
                                <Minus className="h-3 w-3" strokeWidth={3} />
                              </button>
                              <span className="w-5 text-center text-[13px] font-medium text-foreground">{qty}</span>
                              <button
                                onClick={() => updateQuantity(lot.name, 1)}
                                className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:opacity-80 transition-opacity disabled:opacity-30"
                                disabled={qty === 10}
                              >
                                <Plus className="h-3 w-3" strokeWidth={3} />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="px-4 pt-8 pb-6 space-y-5">
        <div className="flex items-center justify-center gap-2">
          <Settings className="h-4 w-4 text-muted-foreground" />
          <span className="text-[13px] font-medium text-foreground">Cupom de desconto</span>
        </div>
        <div className="flex gap-2">
          <Input
            placeholder="Insira o Cupom"
            value={promoCode}
            onChange={(e) => setPromoCode(e.target.value)}
            className="h-10 flex-1 text-[13px] rounded-lg border-border"
          />
          <Button size="sm" onClick={applyPromo} disabled={discount > 0} className="h-10 px-6 rounded-lg text-[13px] font-semibold">
            Aplicar
          </Button>
        </div>

        {discount > 0 && (
          <p className="text-[11px] text-primary font-medium text-center">✓ Desconto de {discount * 100}% aplicado</p>
        )}

        <div className="flex items-center justify-center gap-2 pt-3">
          <span className="text-[14px] text-muted-foreground">Valor total:</span>
          <span className="text-[22px] font-bold text-foreground">R$ {getTotal().toFixed(2).replace(".", ",")}</span>
        </div>

        {getTotalItems() > 0 && (
          <Button onClick={() => setShowPaymentModal(true)} className="w-full h-12 text-[15px] font-semibold rounded-lg mt-4" size="lg">
            Ir para pagamento
          </Button>
        )}
      </div>

      <PixPaymentModal
        open={showPaymentModal}
        onOpenChange={setShowPaymentModal}
        amount={getTotal()}
        totalItems={getTotalItems()}
      />
    </div>
  );
};

export default TicketSelector;
