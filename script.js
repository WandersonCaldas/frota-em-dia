// Troque este número pelo seu WhatsApp com DDI + DDD + número.
// Exemplo: 5561999999999
const WHATSAPP_NUMBER = '5561996646496';

function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function updateStaticWhatsAppLinks() {
  const defaultMessage = 'Olá, quero saber mais sobre o Frota em Dia.';
  const hero = document.getElementById('whatsappHero');
  const footer = document.getElementById('whatsappFooter');

  if (hero) hero.href = buildWhatsAppUrl(defaultMessage);
  if (footer) footer.href = buildWhatsAppUrl('Olá, quero testar o Frota em Dia na minha empresa.');
}

function setupLeadForm() {
  const form = document.getElementById('leadForm');
  if (!form) return;

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const data = new FormData(form);
    const nome = data.get('nome');
    const empresa = data.get('empresa');
    const whatsapp = data.get('whatsapp');
    const veiculos = data.get('veiculos');
    const dificuldade = data.get('dificuldade') || 'Não informado';

    const message = `Olá, quero testar o Frota em Dia.\n\nNome: ${nome}\nEmpresa: ${empresa}\nWhatsApp: ${whatsapp}\nQuantidade de veículos: ${veiculos}\nComo controla manutenção hoje: ${dificuldade}`;

    window.open(buildWhatsAppUrl(message), '_blank', 'noopener');
  });
}

updateStaticWhatsAppLinks();
setupLeadForm();
