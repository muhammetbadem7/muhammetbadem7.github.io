/*
 * MB.ONE · Gmail'i tarayıcıda okuma: Google'ın dönüş sayfası (docs/gmail-tarayici-plan.md). Ayrı dosyadır çünkü CSP satır içi betiğe
 * izin vermez. Adresin # kısmındaki dönüş (erişim belirteci ya da hata, state ile) oturum deposuna konur ve uygulamaya dönülür:
 * belirteç adres geçmişinde kalmaz, uygulamanın Supabase istemcisi onu hiç görmez (görse kendi başarısız girişi sayıp oturumu
 * kapatırdı). Doğrulama (state, belirtecin bu uygulamaya ait olması, hesap) uygulamada yapılır: src/modules/google/browser/oauth.ts.
 */
(function () {
  var target = '/profil/entegrasyonlar?gmail=donus';
  try {
    var hash = window.location.hash.replace(/^#/, '');
    if (/(^|&)state=/.test(hash)) sessionStorage.setItem('mbone.gmail.return', hash);
  } catch (error) {
    /* Oturum deposu kapalı: uygulama "dönüş bulunamadı" diye bir şey yapmaz */
  }
  window.location.replace(target);
})();
