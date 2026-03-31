import { useLocation, useNavigate } from "react-router-dom";
import { CheckCircle2, Clock, Copy, ArrowLeft, Ticket, MapPin, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";

interface ConfirmationState {
  customerName: string;
  customerEmail: string;
  customerCpf: string;
  amount: number;
  totalItems: number;
  pixCode?: string;
  pixQrCodeUrl?: string;
  transactionId?: string;
  status: "pending" | "confirmed" | "expired";
}

const PaymentConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const state = location.state as ConfirmationState | null;

  if (!state) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 gap-4">
        <p className="text-muted-foreground text-[14px]">Nenhum pagamento encontrado.</p>
        <Button variant="outline" onClick={() => navigate("/")} className="gap-2">
          <ArrowLeft className="h-4 w-4" /> Voltar para o evento
        </Button>
      </div>
    );
  }

  const statusConfig = {
    pending: {
      icon: <Clock className="h-10 w-10 text-yellow-500" />,
      title: "Aguardando pagamento",
      description: "Escaneie o QR Code ou copie o código PIX para completar o pagamento.",
      badgeClass: "bg-yellow-500/10 text-yellow-600",
      badgeText: "Pendente",
    },
    confirmed: {
      icon: <CheckCircle2 className="h-10 w-10 text-green-500" />,
      title: "Pagamento confirmado!",
      description: "Seu ingresso foi reservado com sucesso. Confira os detalhes abaixo.",
      badgeClass: "bg-green-500/10 text-green-600",
      badgeText: "Confirmado",
    },
    expired: {
      icon: <Clock className="h-10 w-10 text-destructive" />,
      title: "Pagamento expirado",
      description: "O tempo para pagamento expirou. Tente novamente.",
      badgeClass: "bg-destructive/10 text-destructive",
      badgeText: "Expirado",
    },
  };

  const config = statusConfig[state.status];

  const handleCopy = async () => {
    const code = state.pixCode || "";
    if (code) {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast({ title: "Código copiado!" });
      setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-background">
        <div className="border-b border-border bg-card px-4 py-3 flex items-center gap-3">
        <button onClick={() => navigate("/")} className="text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-[15px] font-semibold text-foreground">Confirmação de compra</h1>
      </div>

      <div className="max-w-lg mx-auto px-4 py-8 space-y-6">
        <div className="flex flex-col items-center text-center gap-3">
          {config.icon}
          <h2 className="text-[18px] font-bold text-foreground">{config.title}</h2>
          <p className="text-[13px] text-muted-foreground max-w-xs">{config.description}</p>
          <span className={`text-[11px] font-bold px-3 py-1 rounded-full ${config.badgeClass}`}>
            {config.badgeText}
          </span>
        </div>

        {state.status === "pending" && state.pixQrCodeUrl && (
          <div className="flex flex-col items-center gap-4 bg-card border border-border rounded-xl p-6">
            <img src={state.pixQrCodeUrl} alt="QR Code PIX" className="w-48 h-48 rounded-lg" />
            {state.pixCode && (
              <Button variant="outline" onClick={handleCopy} className="w-full h-10 text-[13px] gap-2 rounded-lg">
                {copied ? (
                  <><CheckCircle2 className="h-4 w-4 text-primary" /> Código copiado!</>
                ) : (
                  <><Copy className="h-4 w-4" /> Copiar código PIX</>
                )}
              </Button>
            )}
          </div>
        )}

        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-border">
            <h3 className="text-[13px] font-semibold text-foreground">Detalhes do pedido</h3>
          </div>

          <div className="px-4 py-4 space-y-4">
            <div className="flex items-start gap-3">
              <Ticket className="h-4 w-4 text-primary mt-0.5 shrink-0" />
              <div>
                <p className="text-[12px] text-muted-foreground">Ingressos</p>
                <p className="text-[13px] font-medium text-foreground">{state.totalItems} ingresso(s)</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Calendar className="h-4 w-4 text-primary mt-0.5 shrink-0" />
              <div>
                <p className="text-[12px] text-muted-foreground">Evento</p>
                <p className="text-[13px] font-medium text-foreground">PLANTÃO 2026</p>
                <p className="text-[12px] text-muted-foreground">25 de abril de 2026 • 15:00</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="h-4 w-4 text-primary mt-0.5 shrink-0" />
              <div>
                <p className="text-[12px] text-muted-foreground">Local</p>
                <p className="text-[13px] font-medium text-foreground">Marina Park</p>
                <p className="text-[12px] text-muted-foreground">Rua Adolfo Caminha, 300 - Fortaleza, CE</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-border">
            <h3 className="text-[13px] font-semibold text-foreground">Dados do comprador</h3>
          </div>

          <div className="px-4 py-4 space-y-3">
            <div className="flex justify-between">
              <span className="text-[12px] text-muted-foreground">Nome</span>
              <span className="text-[13px] font-medium text-foreground">{state.customerName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[12px] text-muted-foreground">Email</span>
              <span className="text-[13px] font-medium text-foreground">{state.customerEmail}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[12px] text-muted-foreground">CPF</span>
              <span className="text-[13px] font-medium text-foreground">{state.customerCpf}</span>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl px-4 py-4 flex items-center justify-between">
          <span className="text-[14px] text-muted-foreground">Valor total</span>
          <span className="text-[20px] font-bold text-foreground">R$ {state.amount.toFixed(2).replace(".", ",")}</span>
        </div>

        {state.transactionId && (
          <p className="text-[10px] text-muted-foreground/60 text-center">
            ID da transação: {state.transactionId}
          </p>
        )}

        <Button variant="outline" onClick={() => navigate("/")} className="w-full h-11 text-[13px] rounded-lg gap-2">
          <ArrowLeft className="h-4 w-4" /> Voltar para o evento
        </Button>
      </div>
    </div>
  );
};

export default PaymentConfirmation;
