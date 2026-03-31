import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { Loader2, Copy, CheckCircle2 } from "lucide-react";

interface PixPaymentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  amount: number;
  totalItems: number;
}

interface PixData {
  qr_code?: string;
  qr_code_url?: string;
  copy_paste?: string;
  transaction_id?: string;
}

const formatCPF = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
  if (digits.length <= 9) return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
};

const PixPaymentModal = ({ open, onOpenChange, amount, totalItems }: PixPaymentModalProps) => {
  const navigate = useNavigate();
  const [step, setStep] = useState<"form" | "loading" | "qrcode">("form");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [cpf, setCpf] = useState("");
  const [pixData, setPixData] = useState<PixData | null>(null);
  const [copied, setCopied] = useState(false);

  const resetModal = () => {
    setStep("form");
    setName("");
    setEmail("");
    setCpf("");
    setPixData(null);
    setCopied(false);
  };

  const handleOpenChange = (value: boolean) => {
    if (!value) resetModal();
    onOpenChange(value);
  };

  const handleSubmit = async () => {
    if (!name.trim() || !email.trim() || !cpf.trim()) {
      toast({ title: "Preencha todos os campos", variant: "destructive" });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast({ title: "Email inválido", variant: "destructive" });
      return;
    }

    const cpfDigits = cpf.replace(/\D/g, "");
    if (cpfDigits.length !== 11) {
      toast({ title: "CPF inválido", description: "O CPF deve ter 11 dígitos.", variant: "destructive" });
      return;
    }

    setStep("loading");

    try {
      const response = await supabase.functions.invoke("payfort-pix", {
        body: {
          amount,
          customer_name: name.trim(),
          customer_email: email.trim(),
          customer_cpf: cpfDigits,
          description: `${totalItems} ingresso(s) - Evento`,
        },
      });

      if (response.error) throw new Error(response.error.message);

      const { data } = response;
      if (data?.success && data?.data) {
        onOpenChange(false);
        navigate("/confirmacao", {
          state: {
            customerName: name.trim(),
            customerEmail: email.trim(),
            customerCpf: cpf,
            amount,
            totalItems,
            pixCode: data.data.copy_paste || data.data.qr_code || "",
            pixQrCodeUrl: data.data.qr_code_url || "",
            transactionId: data.data.transaction_id || "",
            status: "pending",
          },
        });
        toast({ title: "PIX gerado! 🎉", description: "Escaneie o QR Code ou copie o código." });
      } else {
        throw new Error(data?.error || "Erro ao gerar PIX");
      }
    } catch (error: any) {
      toast({ title: "Erro no pagamento", description: error.message || "Tente novamente.", variant: "destructive" });
      setStep("form");
    }
  };

  const handleCopy = async () => {
    const code = pixData?.copy_paste || pixData?.qr_code || "";
    if (code) {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      toast({ title: "Código copiado!" });
      setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[420px] rounded-xl">
        {step === "form" && (
          <>
            <DialogHeader>
              <DialogTitle className="text-[16px] font-semibold text-foreground">Dados para pagamento</DialogTitle>
              <DialogDescription className="text-[12px] text-muted-foreground">
                Preencha seus dados para gerar o PIX de R$ {amount.toFixed(2).replace(".", ",")}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 pt-2">
              <div className="space-y-1.5">
                <Label htmlFor="name" className="text-[12px] text-muted-foreground">Nome completo</Label>
                <Input
                  id="name"
                  placeholder="Seu nome completo"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-10 text-[13px]"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-[12px] text-muted-foreground">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-10 text-[13px]"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="cpf" className="text-[12px] text-muted-foreground">CPF</Label>
                <Input
                  id="cpf"
                  placeholder="000.000.000-00"
                  value={cpf}
                  onChange={(e) => setCpf(formatCPF(e.target.value))}
                  className="h-10 text-[13px]"
                  maxLength={14}
                />
              </div>

              <Button onClick={handleSubmit} className="w-full h-11 text-[14px] font-semibold rounded-lg mt-2">
                Gerar PIX
              </Button>
            </div>
          </>
        )}

        {step === "loading" && (
          <div className="flex flex-col items-center justify-center py-12 gap-4">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
            <p className="text-[14px] text-muted-foreground font-medium">Gerando seu PIX...</p>
          </div>
        )}

        {step === "qrcode" && pixData && (
          <>
            <DialogHeader>
              <DialogTitle className="text-[16px] font-semibold text-foreground text-center">Pagamento via PIX</DialogTitle>
              <DialogDescription className="text-[12px] text-muted-foreground text-center">
                Escaneie o QR Code ou copie o código para pagar
              </DialogDescription>
            </DialogHeader>

            <div className="flex flex-col items-center gap-4 pt-2">
              <div className="bg-background border border-border rounded-xl p-4">
                {pixData.qr_code_url ? (
                  <img src={pixData.qr_code_url} alt="QR Code PIX" className="w-48 h-48" />
                ) : (
                  <div className="w-48 h-48 bg-muted rounded-lg flex items-center justify-center">
                    <CheckCircle2 className="h-12 w-12 text-primary" />
                  </div>
                )}
              </div>

              <div className="text-center">
                <p className="text-[20px] font-bold text-foreground">
                  R$ {amount.toFixed(2).replace(".", ",")}
                </p>
                <p className="text-[11px] text-muted-foreground mt-1">{totalItems} ingresso(s)</p>
              </div>

              {(pixData.copy_paste || pixData.qr_code) && (
                <Button
                  variant="outline"
                  onClick={handleCopy}
                  className="w-full h-10 text-[13px] gap-2 rounded-lg"
                >
                  {copied ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      Código copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copiar código PIX
                    </>
                  )}
                </Button>
              )}

              <p className="text-[10px] text-muted-foreground/70 text-center">
                O pagamento será confirmado automaticamente após a transferência.
              </p>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default PixPaymentModal;
