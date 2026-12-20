/*
 * MB.ONE · YouTube hesabı: Google'ın dönüş sayfası (gmail-donus.js ile aynı yol). Ayrı dosyadır çünkü CSP satır içi betiğe izin
 * vermez. Adresin # kısmındaki dönüş (erişim belirteci ya da hata, state ile) oturum deposuna konur ve uygulamaya dönülür: belirteç
 * adres geçmişinde kalmaz, uygulamanın Supabase istemcisi onu hiç görmez. Doğrulama (state, belirtecin bu uygulamaya ait olması,
 * YouTube kanalı) uygulamada yapılır: src/modules/video/youtube/store.ts.
 */
(function () {
  var target = '/dijital/video/youtube?youtube=donus';
  try {
    var hash = window.location.hash.replace(/^#/, '');
    if (/(^|&)state=/.test(hash)) sessionStorage.setItem('mbone.youtube.return', hash);
  } catch (error) {
    /* Oturum deposu kapalı: uygulama "dönüş bulunamadı" diye bir şey yapmaz */
  }
  window.location.replace(target);
})();
