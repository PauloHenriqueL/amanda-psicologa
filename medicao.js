// Google Analytics só depois do aceite (LGPD). Conta cliques no WhatsApp sem dado pessoal.
(function () {
    var ID = 'G-G0PDJN79SP';
    var CHAVE = 'consentimento-cookies';
    var NEGADO = { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
    var ACEITO = { analytics_storage: 'granted', ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'denied' };

    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('consent', 'default', NEGADO);

    var carregado = false;
    function carregar() {
        gtag('consent', 'update', ACEITO);
        if (carregado) return;
        carregado = true;
        var s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
        document.head.appendChild(s);
        gtag('js', new Date());
        gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    }

    var aviso;
    function escolher(valor) {
        localStorage.setItem(CHAVE, valor);
        aviso.hidden = true;
        if (valor === 'aceito') carregar();
        else gtag('consent', 'update', NEGADO);
    }

    function montarAviso() {
        aviso = document.createElement('div');
        aviso.className = 'aviso-cookies';
        aviso.setAttribute('role', 'region');
        aviso.setAttribute('aria-label', 'Aviso de cookies');
        aviso.hidden = true;
        aviso.innerHTML =
            '<p>Com a sua permissão, este site usa cookies do Google Analytics para contar visitas e cliques no WhatsApp, sem identificar você. <a href="/privacidade/">Política de privacidade</a></p>' +
            '<div class="aviso-cookies-botoes">' +
            '<button type="button" class="btn btn-secondary" data-escolha="recusado">Recusar</button>' +
            '<button type="button" class="btn btn-primary" data-escolha="aceito">Aceitar</button>' +
            '</div>';
        aviso.addEventListener('click', function (e) {
            var botao = e.target.closest('[data-escolha]');
            if (botao) escolher(botao.getAttribute('data-escolha'));
        });
        document.body.appendChild(aviso);
    }

    document.addEventListener('click', function (e) {
        if (e.target.closest('[data-preferencias-cookies]')) {
            aviso.hidden = false;
            return;
        }
        var link = e.target.closest('a[href^="https://wa.me/"]');
        if (link && carregado) {
            gtag('event', 'clique_whatsapp', { botao: link.textContent.trim().replace(/\s+/g, ' '), pagina: location.pathname });
        }
    });

    montarAviso();
    var escolha = localStorage.getItem(CHAVE);
    if (escolha === 'aceito') carregar();
    else if (escolha !== 'recusado') aviso.hidden = false;
})();
