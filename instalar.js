/* Botão "Instalar app": aparece só no navegador, some quando o app já está instalado */
(() => {
  if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) return;
  let convite = null, fechado = false;
  const caixa = document.createElement('div');
  caixa.id = 'instalar';
  caixa.style.cssText = 'position:fixed;right:12px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:2147483000;display:flex;gap:4px;background:#fff;border-radius:28px;padding:4px;box-shadow:0 6px 20px rgba(0,0,0,.35)';
  const botao = (texto, rotulo, estilo, acao) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = texto; b.setAttribute('aria-label', rotulo);
    b.style.cssText = 'all:unset;cursor:pointer;min-height:48px;min-width:48px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border-radius:24px;font:600 15px system-ui,sans-serif;' + estilo;
    b.onclick = acao; caixa.append(b);
  };
  botao('Instalar app', 'Instalar app', 'padding:0 18px;background:#111827;color:#fff', async () => {
    if (!convite) return alert('No Chrome, toque nos três pontos (⋮) e escolha "Instalar app" ou "Adicionar à tela inicial". Se abriu por outro aplicativo, abra primeiro no Chrome.');
    const c = convite; convite = null; c.prompt();
    if ((await c.userChoice).outcome === 'accepted') caixa.remove();
  });
  botao('×', 'Fechar', 'color:#111827;font-size:22px', () => { fechado = true; caixa.remove(); });
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); convite = e; if (!fechado) document.body.append(caixa); });
  addEventListener('appinstalled', () => caixa.remove());
  addEventListener('load', () => { if (!fechado) document.body.append(caixa); });
})();
