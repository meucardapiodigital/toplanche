/* =====================================================================
   ÁREA DE ENTREGA NO MAPA (igual ao iFood) · Top Lanche Victória
   • O mapa é dividido em quadradinhos (≈110 m). Cada quadradinho pertence a uma faixa,
     e cada faixa tem a sua taxa e o seu tempo.
   • O cliente marca a casa dele no mapa (GPS ou rua + número) e a taxa sai sozinha.
   • O dono muda tudo no painel › Dados da loja › Área de entrega e taxas.
   • Mapa: OpenStreetMap (grátis, sem chave). Busca de endereço: Nominatim (OpenStreetMap).
   Faixas tiradas das telas do iFood da loja em 14/12/2026.
   ===================================================================== */
(function () {
  const PADRAO = {
    loja: { lat: -2.98569, lng: -60.00694 },        /* 2X7V+P6 Santa Etelvina */
    ori: { lat: -2.98502, lng: -60.00784 },         /* canto de cima/esquerda do quadradinho da loja */
    passo: 0.001,                                   /* tamanho do quadradinho em graus (≈111 m) */
    faixas: [
    {km:"0,5 km",taxa:6,min:60,c:"-2,-4;-1,-4;0,-4;1,-4;2,-4;-4,-3;-3,-3;-2,-3;-1,-3;0,-3;1,-3;2,-3;-4,-2;-3,-2;-2,-2;-1,-2;0,-2;1,-2;2,-2;3,-2;-4,-1;-3,-1;-2,-1;-1,-1;0,-1;1,-1;2,-1;3,-1;-3,0;-2,0;-1,0;0,0;1,0;2,0;3,0;4,0;-3,1;-2,1;-1,1;0,1;1,1;2,1;3,1;4,1;-2,2;-1,2;0,2;1,2;2,2;3,2;-2,3;-1,3;0,3;1,3;2,3;3,3;-1,4;0,4;1,4"},
    {km:"1 km",taxa:6,min:60,c:"-2,-6;-1,-6;0,-6;1,-6;-4,-5;-3,-5;-2,-5;-1,-5;0,-5;1,-5;2,-5;3,-5;4,-5;-6,-4;-5,-4;-4,-4;-3,-4;3,-4;4,-4;5,-4;6,-4;-7,-3;-6,-3;-5,-3;3,-3;4,-3;5,-3;6,-3;-7,-2;-6,-2;-5,-2;4,-2;5,-2;6,-2;7,-2;-7,-1;-6,-1;-5,-1;4,-1;5,-1;6,-1;7,-1;-7,0;-6,0;-5,0;-4,0;5,0;6,0;7,0;-7,1;-6,1;-5,1;-4,1;5,1;6,1;7,1;-6,2;-5,2;-4,2;-3,2;4,2;5,2;6,2;-6,3;-5,3;-4,3;-3,3;4,3;5,3;-5,4;-4,4;-3,4;-2,4;3,4;4,4;-5,5;-4,5;-3,5;-2,5;-1,5;0,5;1,5;2,5;3,5"},
    {km:"1,5 km",taxa:7,min:80,c:"-3,-9;-2,-9;3,-9;4,-9;-5,-8;-4,-8;-3,-8;-2,-8;-1,-8;2,-8;3,-8;4,-8;5,-8;-6,-7;-5,-7;-4,-7;-3,-7;-2,-7;-1,-7;0,-7;1,-7;2,-7;3,-7;4,-7;5,-7;6,-7;-8,-6;-7,-6;-6,-6;-5,-6;-4,-6;-3,-6;2,-6;3,-6;4,-6;5,-6;6,-6;-9,-5;-8,-5;-7,-5;-6,-5;-5,-5;5,-5;6,-5;-9,-4;-8,-4;-7,-4;-9,-3;-8,-3;7,-3;8,-3;9,-3;10,-3;-9,-2;-8,-2;8,-2;9,-2;10,-2;11,-2;-9,-1;-8,-1;8,-1;9,-1;10,-1;11,-1;-9,0;-8,0;8,0;9,0;10,0;11,0;-9,1;-8,1;8,1;9,1;10,1;11,1;-9,2;-8,2;-7,2;7,2;8,2;9,2;10,2;11,2;-8,3;-7,3;6,3;7,3;8,3;9,3;10,3;-7,4;-6,4;5,4;6,4;7,4;8,4;9,4;-6,5;4,5;5,5;6,5;7,5;8,5;-5,6;-4,6;-3,6;-2,6;-1,6;0,6;1,6;2,6;3,6;4,6;5,6;6,6;7,6;-5,7;-4,7;-3,7;-2,7;-1,7;0,7;1,7;2,7;3,7;4,7;-5,8;-4,8;-3,8;-2,8;-1,8;0,8;1,8;2,8;3,8;4,8;-4,9;-3,9;-2,9;-1,9;0,9;1,9;2,9;3,9;-3,10;-2,10;-1,10;0,10;1,10;2,10"},
    {km:"2,5 km",taxa:10,min:80,c:"-7,-13;-6,-13;-5,-13;-4,-13;-3,-13;-2,-13;-1,-13;0,-13;1,-13;2,-13;3,-13;4,-13;-7,-12;-6,-12;-5,-12;-4,-12;-3,-12;-2,-12;-1,-12;0,-12;1,-12;2,-12;3,-12;4,-12;5,-12;-7,-11;-6,-11;-5,-11;-4,-11;-3,-11;-2,-11;-1,-11;0,-11;1,-11;2,-11;3,-11;4,-11;5,-11;6,-11;-4,-10;-3,-10;0,-10;1,-10;-12,-9;-11,-9;-10,-9;-12,-8;-11,-8;-10,-8;-13,-7;-12,-7;-11,-7;-10,-7;-13,-6;-12,-6;-11,-6;-10,-6;-12,-5;-11,-5;-12,-4;-11,-4;-11,-3;14,3;-10,4;13,4;14,4;13,5;14,5;8,6;9,6;10,6;11,6;12,6;13,6;14,6;7,7;8,7;9,7;10,7;11,7;12,7;13,7;6,8;7,8;8,8;9,8;10,8;11,8;12,8;-7,9;6,9;7,9;8,9;9,9;10,9;11,9;12,9"},
    {km:"4 km",taxa:12,min:90,c:"1,-14;2,-14;7,-11;-18,-10;-17,-10;8,-10;-19,-9;-18,-9;18,-4;19,-4;-15,-1;-16,0;-15,0;-17,1;-16,1;-15,1;-17,2;-16,2;-15,2;20,2;-17,3;-16,3;-15,3;19,3;20,3;21,3;-17,4;-16,4;-15,4;-14,4;-13,4;19,4;20,4;21,4;18,5;19,5;20,5;21,5;17,6;19,6;20,6;21,6;17,7;18,7;20,7;18,8;1,12;2,12;3,12;4,12;5,12;6,12;7,12;2,13;3,13;4,13;5,13;6,13;7,13;8,13;15,13;5,14;6,14;7,14;8,14;9,14;10,14;13,14;14,14;6,15;7,15;8,15;9,15;10,15;11,15;7,16;8,16"},
    {km:"A confirmar",taxa:null,min:80,c:"-7,-14;-6,-14;-5,-14;-4,-14;-3,-14;-2,-14;-1,-14;0,-14;5,-13;6,-12;-16,-10;-15,-10;-14,-10;-13,-10;-12,-10;-11,-10;-10,-10;-7,-10;-6,-10;-5,-10;-2,-10;-1,-10;2,-10;3,-10;4,-10;5,-10;6,-10;7,-10;-17,-9;-16,-9;-15,-9;-14,-9;-13,-9;-9,-9;-8,-9;-7,-9;-6,-9;-5,-9;-4,-9;-1,-9;0,-9;1,-9;2,-9;5,-9;6,-9;7,-9;8,-9;9,-9;-17,-8;-16,-8;-15,-8;-14,-8;-13,-8;-9,-8;-8,-8;-7,-8;-6,-8;0,-8;1,-8;6,-8;7,-8;8,-8;9,-8;10,-8;11,-8;-17,-7;-16,-7;-15,-7;-14,-7;-9,-7;-8,-7;-7,-7;7,-7;8,-7;9,-7;10,-7;11,-7;-18,-6;-17,-6;-16,-6;-15,-6;-14,-6;-9,-6;7,-6;8,-6;9,-6;10,-6;11,-6;-18,-5;-17,-5;-16,-5;-15,-5;-14,-5;-13,-5;-10,-5;7,-5;8,-5;9,-5;10,-5;11,-5;12,-5;-18,-4;-17,-4;-16,-4;-15,-4;-14,-4;-13,-4;-10,-4;7,-4;8,-4;9,-4;10,-4;11,-4;12,-4;13,-4;14,-4;15,-4;16,-4;17,-4;-18,-3;-17,-3;-16,-3;-15,-3;-14,-3;-13,-3;-12,-3;-10,-3;11,-3;12,-3;13,-3;14,-3;15,-3;16,-3;17,-3;18,-3;-18,-2;-17,-2;-16,-2;-15,-2;-14,-2;-13,-2;-12,-2;-11,-2;-10,-2;12,-2;13,-2;14,-2;15,-2;16,-2;17,-2;18,-2;-18,-1;-16,-1;-14,-1;-13,-1;-12,-1;-11,-1;-10,-1;12,-1;13,-1;14,-1;15,-1;16,-1;-18,0;-17,0;-14,0;-13,0;-12,0;-11,0;-10,0;12,0;13,0;14,0;15,0;16,0;-19,1;-18,1;-14,1;-13,1;-11,1;-10,1;12,1;13,1;14,1;15,1;16,1;17,1;18,1;19,1;-19,2;-18,2;-14,2;-10,2;12,2;13,2;14,2;15,2;16,2;17,2;18,2;19,2;-18,3;-10,3;-9,3;11,3;12,3;13,3;15,3;16,3;17,3;18,3;-9,4;-8,4;2,4;10,4;11,4;12,4;15,4;16,4;17,4;18,4;-9,5;-8,5;-7,5;9,5;10,5;11,5;12,5;16,5;17,5;-8,6;-7,6;-6,6;15,6;16,6;-8,7;-7,7;-6,7;5,7;6,7;15,7;16,7;-7,8;-6,8;5,8;13,8;17,8;-8,9;-6,9;-5,9;4,9;5,9;13,9;14,9;-8,10;-7,10;-6,10;-5,10;-4,10;3,10;4,10;5,10;6,10;7,10;8,10;9,10;10,10;11,10;12,10;13,10;14,10;16,10;-7,11;-6,11;-5,11;-4,11;-3,11;-2,11;-1,11;0,11;1,11;2,11;3,11;4,11;5,11;6,11;7,11;8,11;9,11;10,11;11,11;12,11;13,11;14,11;15,11;16,11;-7,12;-6,12;-5,12;-4,12;-3,12;-2,12;-1,12;0,12;8,12;9,12;10,12;11,12;12,12;13,12;14,12;15,12;16,12;-8,13;-7,13;-6,13;-5,13;-4,13;-3,13;-2,13;-1,13;0,13;1,13;9,13;10,13;11,13;14,13;-9,14;-8,14;-7,14;-6,14;-5,14;-4,14;-3,14;-2,14;-1,14;0,14;1,14;2,14;3,14;4,14;11,14;12,14;-9,15;-8,15;-7,15;-6,15;-5,15;-4,15;-3,15;-2,15;-1,15;0,15;1,15;2,15;3,15;4,15;5,15;-7,16;-6,16;-5,16;-4,16;-3,16;-2,16;5,16;6,16;-5,17"}
    ]
  };
  const num = v => typeof v === "number" ? v : parseFloat(String(v == null ? "" : v).replace(",", "."));
  const valida = a => !!a && a.loja && a.ori && num(a.passo) > 0 && Array.isArray(a.faixas) && a.faixas.length > 0;
  /* quadradinho de um ponto */
  const cel = (a, lat, lng) => [Math.floor((lng - a.ori.lng) / a.passo), Math.floor((a.ori.lat - lat) / a.passo)];
  const celK = (i, j) => i + "," + j;
  const limites = (a, i, j) => [[a.ori.lat - (j + 1) * a.passo, a.ori.lng + i * a.passo], [a.ori.lat - j * a.passo, a.ori.lng + (i + 1) * a.passo]];
  let CACHE = null, CACHE_A = null;
  function mapa(a) {   /* "i,j" -> índice da faixa */
    if (CACHE_A === a) return CACHE; const m = new Map();
    a.faixas.forEach((f, n) => String(f.c || "").split(";").forEach(k => { if (k) m.set(k, n); }));
    CACHE = m; CACHE_A = a; return m;
  }
  function faixa(a, lat, lng) {
    if (!valida(a) || !isFinite(lat) || !isFinite(lng)) return null;
    const [i, j] = cel(a, lat, lng), n = mapa(a).get(celK(i, j));
    if (n == null) return null; const f = a.faixas[n];
    return { n, km: f.km, taxa: f.taxa == null || f.taxa === "" ? null : num(f.taxa), min: num(f.min) || 0 };
  }
  const distKm = (a, b) => { const R = 6371, r = x => x * Math.PI / 180, dl = r(b.lat - a.lat), dg = r(b.lng - a.lng);
    const h = Math.sin(dl / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(dg / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); };
  /* caixa em volta de tudo (para a busca de endereço ficar só na região da loja) */
  function caixa(a) { const ks = [...mapa(a).keys()].map(k => k.split(",").map(Number)); if (!ks.length) return null;
    const is = ks.map(k => k[0]), js = ks.map(k => k[1]), m = 0.01;
    return { o: a.ori.lng + Math.min(...is) * a.passo - m, l: a.ori.lng + (Math.max(...is) + 1) * a.passo + m, n: a.ori.lat - Math.min(...js) * a.passo + m, s: a.ori.lat - (Math.max(...js) + 1) * a.passo - m }; }

  /* ---- Leaflet (biblioteca do mapa, fica na pasta lib/leaflet) ---- */
  let LP = null;
  function leaflet() {
    if (window.L && window.L.map) return Promise.resolve(window.L);
    if (LP) return LP;
    const base = (document.currentScript && document.currentScript.src) || "";
    LP = new Promise((ok, er) => {
      const css = document.createElement("link"); css.rel = "stylesheet"; css.href = "lib/leaflet/leaflet.css"; document.head.appendChild(css);
      const s = document.createElement("script"); s.src = "lib/leaflet/leaflet.js"; s.onload = () => ok(window.L); s.onerror = () => { LP = null; er(new Error("mapa")); };
      document.head.appendChild(s);
    });
    return LP;
  }
  const TILE = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
  const ATRIB = '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>';
  function camada(L) { return L.tileLayer(TILE, { maxZoom: 19, attribution: ATRIB }); }

  /* ---- endereço <-> ponto (Nominatim, do OpenStreetMap). Só busca quando o cliente pede: no máximo 1 por segundo ---- */
  let ULT = 0; const espera = async () => { const d = 1100 - (Date.now() - ULT); if (d > 0) await new Promise(r => setTimeout(r, d)); ULT = Date.now(); };
  const NOM = "https://nominatim.openstreetmap.org/";
  async function busca(a, texto) {
    await espera(); const b = caixa(a) || caixa(PADRAO);
    const u = `${NOM}search?format=jsonv2&addressdetails=1&limit=5&countrycodes=br&accept-language=pt-BR&viewbox=${b.o},${b.n},${b.l},${b.s}&bounded=1&q=${encodeURIComponent(texto + ", Manaus, Amazonas")}`;
    const r = await fetch(u, { headers: { "Accept": "application/json" } }); if (!r.ok) throw new Error("busca");
    const l = await r.json(); return (Array.isArray(l) ? l : []).map(x => ({ lat: +x.lat, lng: +x.lon, rua: (x.address && (x.address.road || x.address.pedestrian)) || "", num: (x.address && x.address.house_number) || "", bairro: bairroDe(x.address), exato: !!(x.address && x.address.house_number) }));
  }
  function bairroDe(ad) { ad = ad || {}; return ad.suburb || ad.neighbourhood || ad.quarter || ad.city_district || ""; }
  async function endereco(lat, lng) {
    await espera(); const r = await fetch(`${NOM}reverse?format=jsonv2&addressdetails=1&zoom=18&accept-language=pt-BR&lat=${lat}&lon=${lng}`, { headers: { "Accept": "application/json" } });
    if (!r.ok) throw new Error("endereco"); const x = await r.json(); const ad = x.address || {};
    return { rua: ad.road || ad.pedestrian || "", num: ad.house_number || "", bairro: bairroDe(ad) };
  }

  window.AREA = { PADRAO, valida, cel, celK, limites, faixa, mapa, distKm, leaflet, camada, busca, endereco, num };
})();
