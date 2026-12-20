/*
 * MB.ONE açılış betiği (React'ten önce çalışır). Ayrı dosyadır çünkü CSP satır içi betiğe izin vermez.
 *
 * 1) Tema: ilk boyamadan önce uygulanır (beyaz/siyah parlama olmaz). Tercih, uygulama içindeki
 *    ayarla aynı anahtarda tutulur: src/core/settings/settings.ts (THEME_STORAGE_KEY).
 * 2) Güvenlik ağı: uygulamanın betiği yüklenemezse (ör. güncelleme anında eski sürümün dosyası artık
 *    yoksa) bekleyen yeni sürümü etkinleştirir ve sayfayı bir kez yeniler. Oturum başına bir kez denenir;
 *    uygulama açılınca işaret silinir (src/main.tsx, RECOVERY_KEY).
 */
(function () {
  var root = document.documentElement;
  var dark = true;
  try {
    var preference = localStorage.getItem('mbone.theme') || 'system';
    dark =
      preference === 'dark' ||
      (preference === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  } catch (error) {
    /* localStorage kapalıysa koyu temada kal */
  }
  // Başka bir sitenin çerçevesinde açılırsa (tıklama tuzağı) gösterilmez: GitHub Pages X-Frame-Options / frame-ancestors
  // başlığı gönderemediği için koruma burada yapılır
  if (window.top !== window.self) {
    root.style.display = 'none';
    try {
      window.top.location.replace(window.self.location.href);
    } catch (error) {
      /* başka köken: sayfa gizli kalır */
    }
    return;
  }
  root.setAttribute('data-theme', dark ? 'dark' : 'light');
  root.style.colorScheme = dark ? 'dark' : 'light';
  // Gezinme: altta yüzen dock (varsayılan) ya da klasik kenar menüsü (src/core/settings/settings.ts, NAV_STORAGE_KEY)
  var nav = 'dock';
  try {
    nav = localStorage.getItem('mbone.nav') === 'classic' ? 'classic' : 'dock';
  } catch (error) {
    /* localStorage kapalıysa dock */
  }
  root.setAttribute('data-nav', nav);

  var RECOVERY_KEY = 'mbone.recovery';

  function reload() {
    window.location.reload();
  }

  function recover() {
    try {
      if (sessionStorage.getItem(RECOVERY_KEY)) return;
      sessionStorage.setItem(RECOVERY_KEY, String(Date.now()));
    } catch (error) {
      return;
    }
    if (!('serviceWorker' in navigator)) {
      reload();
      return;
    }
    navigator.serviceWorker.getRegistration().then(function (registration) {
      var waiting = registration && registration.waiting;
      if (!waiting) {
        reload();
        return;
      }
      navigator.serviceWorker.addEventListener('controllerchange', reload);
      waiting.postMessage({ type: 'SKIP_WAITING' });
      setTimeout(reload, 1500);
    }, reload);
  }

  // Modül betiği yüklenemeyince <script> öğesinde "error" olayı oluşur (kabarcıklanmaz; yakalama evresinde dinlenir).
  // Yalnız uygulamanın kendi dosyaları: başka kökenden betik (ör. kayıtta CAPTCHA için Cloudflare Turnstile) içerik engelleyici ya da
  // bağlantı yüzünden yüklenemezse sayfa yenilenmez (yoksa giriş penceresi her açılışta kapanırdı).
  window.addEventListener(
    'error',
    function (event) {
      var element = event.target;
      if (element && element.tagName === 'SCRIPT' && String(element.src || '').indexOf(window.location.origin + '/') === 0) recover();
    },
    true,
  );
})();
