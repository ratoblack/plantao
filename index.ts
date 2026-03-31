import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { z } from "https://deno.land/x/zod@v3.22.4/mod.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const PAYFORT_BASE_URL = "https://api.payfortbank.com";

const PixRequestSchema = z.object({
  amount: z.number().positive(),
  customer_name: z.string().min(1).max(255),
  customer_email: z.string().email(),
  customer_cpf: z.string().min(11).max(14),
  description: z.string().min(1).max(140),
});

async function getAuthToken(): Promise<string> {
  const apiKey = Deno.env.get("PAYFORT_API_KEY");
  const apiSecret = Deno.env.get("PAYFORT_API_SECRET");

  if (!apiKey) throw new Error("PAYFORT_API_KEY is not configured");
  if (!apiSecret) throw new Error("PAYFORT_API_SECRET is not configured");

  const credentials = btoa(`${apiKey}:${apiSecret}`);

  const response = await fetch(`${PAYFORT_BASE_URL}/api/auth`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${credentials}`,
    },
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`PayFort auth failed [${response.status}]: ${body}`);
  }

  const data = await response.json();
  return data.token;
}

async function createPixPayment(
  token: string,
  params: z.infer<typeof PixRequestSchema>
) {
  const response = await fetch(`${PAYFORT_BASE_URL}/api/v1/pix/in/qrcode`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amountInCents: Math.round(params.amount * 100),
      description: params.description,
      customer: {
        name: params.customer_name,
        email: params.customer_email,
        documentType: "cpf",
        document: params.customer_cpf.replace(/\D/g, ""),
      },
    }),
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`PayFort PIX creation failed [${response.status}]: ${body}`);
  }

  return await response.json();
}

serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const body = await req.json();
    const parsed = PixRequestSchema.safeParse(body);

    if (!parsed.success) {
      return new Response(
        JSON.stringify({ error: parsed.error.flatten().fieldErrors }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const token = await getAuthToken();
    const pixResult = await createPixPayment(token, parsed.data);

    const pixData = pixResult.data || {};
    return new Response(
      JSON.stringify({
        success: true,
        data: {
          qr_code: pixData.pix?.emv || "",
          qr_code_url: pixData.pix?.qrCode ? `data:image/png;base64,${pixData.pix.qrCode}` : "",
          copy_paste: pixData.pix?.emv || "",
          transaction_id: pixData.id || "",
          status: pixData.status || "pending",
        },
      }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return new Response(
      JSON.stringify({ success: false, error: errorMessage }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
