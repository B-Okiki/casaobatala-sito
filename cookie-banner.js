// Cookie Banner per Casa Obàtálá
// Conforme GDPR + ePR - Cookie tecnici + GA4 (consenso) + MailerLite (consenso) + Cloudflare Web Analytics (cookie-free)

// ─── GA4 Consent Mode: default DENIED ───────────────────────────────────────
// Deve girare PRIMA del caricamento del tag gtag.js
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
gtag('consent', 'default', {
    'analytics_storage': 'denied',
    'ad_storage': 'denied',
    'wait_for_update': 500
});

// Inizializza GA4 — config sempre presente, ma i dati vengono inviati
// solo se analytics_storage è 'granted' (Consent Mode v2)
gtag('js', new Date());
gtag('config', 'G-CY01LVTL28', { 'anonymize_ip': true });

// Se l'utente aveva già dato consenso in una visita precedente, riattiva subito
if (localStorage.getItem('cookieConsent') === 'accepted') {
    gtag('consent', 'update', { 'analytics_storage': 'granted' });
}
// ─────────────────────────────────────────────────────────────────────────────

// ─── MailerLite: caricamento condizionato ─────────────────────────────────────
// Chiama questa funzione SOLO dopo il consenso. Non caricare mai webforms.min.js
// direttamente nell'HTML — il cookie ml_guid viene scritto al caricamento dello script.
function loadMailerLite() {
    if (window._mlLoaded) return; // evita doppio caricamento
    // Carica lo script (e quindi ml_guid) solo nelle pagine con il modulo newsletter
    if (!document.querySelector('.ml-subscribe-form')) return;
    window._mlLoaded = true;
    var s = document.createElement('script');
    s.src = 'https://groot.mailerlite.com/js/w/webforms.min.js?v95037e5bac78f29ed026832ca21a7c7b';
    s.type = 'text/javascript';
    s.onload = function () {
        window._mlReady = true; // da ora è MailerLite a gestire l'invio del form
        // Lancia il fetch di tracking solo dopo che lo script è pronto
        fetch('https://assets.mailerlite.com/jsonp/2173773/forms/181466867924207361/takel');
    };
    document.head.appendChild(s);
}

// Se aveva già acconsentito in una visita precedente, carica subito
if (localStorage.getItem('cookieConsent') === 'accepted') {
    // Aspetta che il DOM sia pronto prima di iniettare lo script
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', loadMailerLite);
    } else {
        loadMailerLite();
    }
}
// ─────────────────────────────────────────────────────────────────────────────

// ─── Newsletter senza consenso cookie ────────────────────────────────────────
// Se l'utente NON ha accettato i cookie, webforms.min.js non è caricato e il form
// partirebbe come POST nativo (target="_blank"), mostrando in una nuova scheda il
// JSON grezzo {"success":true}. Qui intercettiamo l'invio, lo mandiamo in un iframe
// nascosto (nessuno script/cookie MailerLite) e mostriamo il messaggio di conferma.
// Se invece MailerLite è già attivo (consenso dato), lascia fare a lui.
(function () {
    function setupNewsletterFallback() {
        var form = document.querySelector('form.ml-block-form');
        if (!form) return;

        var container = form.closest('.ml-form-embedContainer');
        var checkbox = form.querySelector('.ml-form-checkboxRow input[type="checkbox"]');
        var emailInput = form.querySelector('input[type="email"]');
        var submitted = false;

        var frame = document.createElement('iframe');
        frame.name = 'ml-hidden-frame';
        frame.title = 'Invio newsletter';
        frame.style.display = 'none';
        document.body.appendChild(frame);

        var msg = document.createElement('p');
        msg.setAttribute('role', 'alert');
        msg.style.cssText = 'display:none;color:#a31515;font-size:0.85rem;margin:0.5rem 0 0;';
        form.appendChild(msg);

        function showSuccess() {
            if (!container) return;
            var ok = container.querySelector('.row-success');
            var fm = container.querySelector('.row-form');
            if (fm) fm.style.display = 'none';
            if (ok) ok.style.display = 'block';
        }

        frame.addEventListener('load', function () {
            if (submitted) showSuccess();
        });

        form.addEventListener('submit', function (e) {
            if (window._mlReady) return; // gestisce MailerLite
            e.preventDefault();

            if (!emailInput || !emailInput.value.trim() || !emailInput.checkValidity()) {
                msg.textContent = 'Inserisci un indirizzo email valido.';
                msg.style.display = 'block';
                return;
            }
            if (checkbox && !checkbox.checked) {
                msg.textContent = 'Per iscriverti devi accettare la Privacy Policy.';
                msg.style.display = 'block';
                return;
            }
            msg.style.display = 'none';

            submitted = true;
            form.target = 'ml-hidden-frame';
            form.submit(); // submit programmatico: non richiama questo handler
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', setupNewsletterFallback);
    } else {
        setupNewsletterFallback();
    }
})();
// ─────────────────────────────────────────────────────────────────────────────

function showCookieBanner() {
    // Rimuove eventuali istanze precedenti (riapertura da "Gestisci cookie")
    ['cookie-banner', 'cookie-modal'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.remove();
    });

    const bannerHTML = `
    <div id="cookie-banner" style="
        position: fixed;
        bottom: 0;
        left: 0;
        right: 0;
        background: #fff;
        border-top: 2px solid #8B4513;
        padding: 1rem 1.2rem;
        box-shadow: 0 -4px 20px rgba(0,0,0,0.15);
        z-index: 9999;
        font-family: 'Inter', -apple-system, sans-serif;
    ">
        <div style="max-width: 1200px; margin: 0 auto;">
            <div style="display: flex; flex-wrap: wrap; gap: 1rem; align-items: center; justify-content: space-between;">
                <div style="flex: 1; min-width: 280px;">
                    <p style="font-size: 0.9rem; color: #2a2a2a; margin: 0 0 0.5rem 0; line-height: 1.5;">
                        <strong style="color: #8B4513;">🍪 Questo sito usa cookie tecnici e analitici</strong>
                    </p>
                    <p style="font-size: 0.8rem; color: #6b5d4f; margin: 0; line-height: 1.4;">
                        Utilizziamo cookie tecnici necessari al funzionamento e, con il tuo consenso, Google Analytics 4 per statistiche anonime e MailerLite per la newsletter.
                        <a href="/cookie-policy" style="color: #8B4513; text-decoration: underline;">Maggiori informazioni</a>
                    </p>
                </div>
                <div style="display: flex; gap: 0.8rem; flex-wrap: wrap;">
                    <button onclick="acceptCookies()" style="
                        padding: 0.7rem 1.5rem;
                        background: linear-gradient(135deg, #8B4513, #A0522D);
                        color: white;
                        border: none;
                        border-radius: 50px;
                        font-size: 0.85rem;
                        cursor: pointer;
                        font-family: inherit;
                    ">Accetta</button>
                    <button onclick="rejectCookies()" style="
                        padding: 0.7rem 1.5rem;
                        background: transparent;
                        color: #8B4513;
                        border: 1px solid #8B4513;
                        border-radius: 50px;
                        font-size: 0.85rem;
                        cursor: pointer;
                        font-family: inherit;
                    ">Rifiuta</button>
                    <button onclick="openCookieSettings()" style="
                        padding: 0.7rem 1.5rem;
                        background: transparent;
                        color: #6b5d4f;
                        border: 1px solid #ccc;
                        border-radius: 50px;
                        font-size: 0.85rem;
                        cursor: pointer;
                        font-family: inherit;
                    ">Personalizza</button>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal Personalizzazione -->
    <div id="cookie-modal" style="
        display: none;
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0,0,0,0.5);
        z-index: 10000;
        padding: 1rem;
        overflow-y: auto;
    ">
        <div style="
            background: #fff;
            max-width: 500px;
            margin: 2rem auto;
            border-radius: 12px;
            overflow: hidden;
            font-family: 'Inter', -apple-system, sans-serif;
        ">
            <div style="background: linear-gradient(135deg, #8B4513, #B8860B); color: white; padding: 1.2rem;">
                <h3 style="margin: 0; font-size: 1.2rem;">Preferenze Cookie</h3>
            </div>
            <div style="padding: 1.5rem;">

                <!-- Cookie Tecnici -->
                <div style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid #eee;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                        <strong style="color: #8B4513;">Cookie Tecnici</strong>
                        <span style="background: #8B4513; color: white; padding: 0.2rem 0.6rem; border-radius: 10px; font-size: 0.75rem;">Sempre attivi</span>
                    </div>
                    <p style="font-size: 0.85rem; color: #6b5d4f; margin: 0; line-height: 1.5;">
                        Necessari per il funzionamento del sito: memorizzazione delle preferenze cookie, protezione sicurezza Cloudflare.
                    </p>
                </div>

                <!-- Cookie Analitici -->
                <div style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid #eee;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                        <strong style="color: #555;">Cookie Analitici</strong>
                        <span id="analyticsStatusBadge" style="background: #ccc; color: #666; padding: 0.2rem 0.6rem; border-radius: 10px; font-size: 0.75rem;">Richiedono consenso</span>
                    </div>
                    <p style="font-size: 0.85rem; color: #6b5d4f; margin: 0; line-height: 1.5;">
                        <strong>Google Analytics 4</strong> — statistiche anonime di navigazione (pagine visitate, durata sessione, provenienza del traffico). Cookie: <code>_ga</code> (2 anni), <code>_ga_*</code> (1 giorno). Attivati solo con il tuo consenso.
                    </p>
                </div>

                <!-- Cloudflare Web Analytics (no cookie) -->
                <div style="margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid #eee;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                        <strong style="color: #8B4513;">Cloudflare Web Analytics</strong>
                        <span style="background: #8B4513; color: white; padding: 0.2rem 0.6rem; border-radius: 10px; font-size: 0.75rem;">Sempre attivi</span>
                    </div>
                    <p style="font-size: 0.85rem; color: #6b5d4f; margin: 0; line-height: 1.5;">
                        Statistiche aggregate <strong>senza cookie</strong>, senza tracciamento individuale, senza raccolta di dati personali. Conforme GDPR senza consenso (Privacy-First Analytics).
                    </p>
                </div>

                <!-- MailerLite Newsletter -->
                <div style="margin-bottom: 1.5rem;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                        <strong style="color: #555;">Cookie Newsletter (MailerLite)</strong>
                        <span id="marketingStatusBadge" style="background: #ccc; color: #666; padding: 0.2rem 0.6rem; border-radius: 10px; font-size: 0.75rem;">Richiedono consenso</span>
                    </div>
                    <p style="font-size: 0.85rem; color: #6b5d4f; margin: 0; line-height: 1.5;">
                        <strong>MailerLite</strong> — gestione iscrizioni newsletter. Cookie: <code>ml_guid</code> (identificatore iscritto). Attivato solo con il tuo consenso e solo sulla pagina Blog.
                    </p>
                </div>

                <div style="display: flex; gap: 0.8rem; justify-content: flex-end; margin-top: 1.5rem;">
                    <button onclick="rejectCookies()" style="
                        padding: 0.7rem 1.2rem;
                        background: transparent;
                        color: #8B4513;
                        border: 1px solid #8B4513;
                        border-radius: 50px;
                        font-size: 0.85rem;
                        cursor: pointer;
                        font-family: inherit;
                    ">Rifiuta analitici</button>
                    <button onclick="acceptCookies()" style="
                        padding: 0.7rem 1.2rem;
                        background: linear-gradient(135deg, #8B4513, #A0522D);
                        color: white;
                        border: none;
                        border-radius: 50px;
                        font-size: 0.85rem;
                        cursor: pointer;
                        font-family: inherit;
                    ">Accetta tutti</button>
                </div>
            </div>
        </div>
    </div>
    `;

    document.body.insertAdjacentHTML('beforeend', bannerHTML);
}

// Prima visita: mostra il banner solo se l'utente non ha ancora scelto
if (!localStorage.getItem('cookieConsent')) {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', showCookieBanner);
    } else {
        showCookieBanner();
    }
}

// Link "Gestisci cookie" nel footer: permette di cambiare o revocare la scelta
function openCookiePreferences() {
    showCookieBanner();
    return false;
}

function addCookieSettingsLink() {
    var link = document.querySelector('footer a[href*="cookie-policy"]');
    if (!link || document.getElementById('cookie-settings-link')) return;
    var sep = document.createTextNode(' | ');
    var a = document.createElement('a');
    a.id = 'cookie-settings-link';
    a.href = '#';
    a.textContent = 'Gestisci cookie';
    a.addEventListener('click', function (e) {
        e.preventDefault();
        openCookiePreferences();
    });
    link.parentNode.insertBefore(sep, link.nextSibling);
    link.parentNode.insertBefore(a, sep.nextSibling);
}
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addCookieSettingsLink);
} else {
    addCookieSettingsLink();
}

// ─── Funzioni globali ────────────────────────────────────────────────────────

function acceptCookies() {
    localStorage.setItem('cookieConsent', 'accepted');
    localStorage.setItem('cookieConsentDate', new Date().toISOString());
    // Attiva GA4
    gtag('consent', 'update', { 'analytics_storage': 'granted' });
    // Attiva MailerLite (solo se siamo sulla pagina che lo usa)
    loadMailerLite();
    hideBanner();
}

function deleteCookie(name) {
    var host = location.hostname;
    var parts = host.split('.');
    var domains = [host, '.' + host];
    if (parts.length > 2) domains.push('.' + parts.slice(-2).join('.'));
    domains.push('.' + parts.slice(-2).join('.'));
    domains.forEach(function (d) {
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=' + d;
    });
    document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
}

function rejectCookies() {
    var wasAccepted = localStorage.getItem('cookieConsent') === 'accepted';
    localStorage.setItem('cookieConsent', 'rejected');
    localStorage.setItem('cookieConsentDate', new Date().toISOString());
    gtag('consent', 'update', { 'analytics_storage': 'denied' });
    hideBanner();
    if (wasAccepted) {
        // Revoca: elimina i cookie già installati e ricarica senza gli script
        document.cookie.split(';').forEach(function (c) {
            var n = c.split('=')[0].trim();
            if (n === '_ga' || n.indexOf('_ga_') === 0 || n === 'ml_guid') deleteCookie(n);
        });
        location.reload();
    }
}

function openCookieSettings() {
    const modal = document.getElementById('cookie-modal');
    if (modal) modal.style.display = 'block';
}

function hideBanner() {
    const banner = document.getElementById('cookie-banner');
    const modal = document.getElementById('cookie-modal');
    if (banner) banner.style.display = 'none';
    if (modal) modal.style.display = 'none';
}

// Chiudi modal cliccando fuori
document.addEventListener('click', function (e) {
    const modal = document.getElementById('cookie-modal');
    if (modal && e.target === modal) {
        modal.style.display = 'none';
    }
});
