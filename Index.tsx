import EventNavbar from "@/components/EventNavbar";
import EventHero from "@/components/EventHero";
import EventDescription from "@/components/EventDescription";
import TicketSelector from "@/components/TicketSelector";
import EventFooterInfo from "@/components/EventFooterInfo";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <EventNavbar />
      <EventHero />

      <TicketSelector />

      <div className="container mx-auto px-4 py-10">
        <EventDescription />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl">
          <EventFooterInfo />
        </div>
      </div>

      <footer className="border-t border-border bg-secondary text-secondary-foreground py-10 mt-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-3 text-sm">Quem somos</h4>
              <ul className="space-y-2 text-sm text-secondary-foreground/70">
                <li><a href="#" className="hover:text-secondary-foreground transition-colors">Sobre nós</a></li>
                <li><a href="#" className="hover:text-secondary-foreground transition-colors">Nossas políticas</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-sm">Termos e Políticas</h4>
              <ul className="space-y-2 text-sm text-secondary-foreground/70">
                <li><a href="#" className="hover:text-secondary-foreground transition-colors">Termos de uso</a></li>
                <li><a href="#" className="hover:text-secondary-foreground transition-colors">Política de privacidade</a></li>
                <li><a href="#" className="hover:text-secondary-foreground transition-colors">Política de cookies</a></li>
                <li><a href="#" className="hover:text-secondary-foreground transition-colors">Meia entrada</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-sm">Ajuda</h4>
              <ul className="space-y-2 text-sm text-secondary-foreground/70">
                <li><a href="#" className="hover:text-secondary-foreground transition-colors">Perguntas frequentes</a></li>
                <li><a href="#" className="hover:text-secondary-foreground transition-colors">Fale conosco</a></li>
              </ul>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
};

export default Index;
