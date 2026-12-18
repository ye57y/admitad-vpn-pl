/**
 * Admitad affiliate URL map.
 * Only real tracking URLs from the Admitad publisher panel belong here.
 * Do NOT invent tracking URLs and do NOT put hash placeholders (#admitad-…) in this map.
 * Providers without an Admitad offer are linked from index.html to their official websites.
 */
window.ADMITAD_LINKS = {
  wpsoffice: "https://yynbx.com/g/nv5qc75bd98ba50fa66a0e10b6b7ca/",
  wondershare: "https://kjuzv.com/g/8u3trxihmwc5205e972def655e4ac9/",
  prohoster: "https://ntzgd.com/g/gaetfoqpj7c5205e972d934d4157fe/",
  purevpn: "https://plrvq.com/g/ayvzzawv40cd2a4ab08cdd63dd688c/",
  adguard: "https://dhwnh.com/g/xc497owldvcd2a4ab08ca9584d7a68/"
};

document.addEventListener("DOMContentLoaded", function () {
  var map = window.ADMITAD_LINKS || {};
  document.querySelectorAll("a.cta[data-partner]").forEach(function (el) {
    var key = el.getAttribute("data-partner");
    var href = key && map[key];
    if (typeof href === "string" && /^https?:\/\//i.test(href)) {
      el.setAttribute("href", href);
    }
  });
});
