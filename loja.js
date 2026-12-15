/* Dados desta loja para o Painel Lima Tech (o painel é o mesmo para todas as lojas).
   Mudou algo aqui? Aumente o "v" para o navegador buscar a versão nova. */
window.LOJA = {
  id: "toplanche",                      // nome da pasta e da loja no banco (Firebase: lojas/toplanche)
  nome: "Top Lanche Victória",
  curto: "Top Lanche",       // usado no "Bom dia, ...!"
  de: "do", em: "no",             // "painel do ...", "obrigado por pedir no ..."
  email: "toplanche@gmail.com",     // e-mail que já aparece no login
  preparo: "já vai pra chapa! 🔥🍔",  // mensagem de pedido aceito
  fontes: "https://fonts.googleapis.com/css2?family=Lilita+One&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap",
  v: 1,
  /* plaquinha da mesa com a identidade da loja (QR Code do cardápio) */
  placa: async function (k, { carregaImg, caixa, linkPlaca, PLW, PLH }) {
  if(typeof qrcode!=="function") throw new Error("qr");
  const [logo,pizza,burger,fx]=await Promise.all(["logo-branca","pizza","burger-bacon","listras"].map(n=>carregaImg(`img/${n}.webp`)));
  try{ await Promise.all([document.fonts.load('100px "Lilita One"',"FAÇA MESA 0123456789"),document.fonts.load('800 40px "Plus Jakarta Sans"',"câmera")]); }catch(e){}
  const c=document.createElement("canvas"); c.width=PLW; c.height=PLH; const x=c.getContext("2d"), M=PLW/2;
  x.fillStyle="#d60000"; x.fillRect(0,0,PLW,PLH);
  const g=x.createRadialGradient(M,820,100,M,820,1000); g.addColorStop(0,"rgba(255,60,40,.55)"); g.addColorStop(1,"rgba(120,0,0,.45)"); x.fillStyle=g; x.fillRect(0,0,PLW,PLH);
  x.imageSmoothingQuality="high"; x.textAlign="center"; x.textBaseline="alphabetic";
  const lw=440, lh=lw*logo.naturalHeight/logo.naturalWidth; x.drawImage(logo,M-lw/2,30,lw,lh);
  /* chamada */
  const tx=(t,y,s,cor,f,mx)=>{ x.font=`${f||"400"} ${s}px ${f?'"Plus Jakarta Sans",Arial':'"Lilita One","Arial Black",Arial'}, sans-serif`; x.fillStyle=cor; x.fillText(t,M,y,mx||PLW-110); };
  x.shadowColor="rgba(70,0,0,.55)"; x.shadowOffsetY=7; tx("FAÇA SEU",423,128,"#fff"); tx("PEDIDO AQUI",570,150,"#ffd90f"); x.shadowColor="transparent"; x.shadowOffsetY=0;
  /* comida dos lados, atrás do QR */
  x.shadowColor="rgba(60,0,0,.5)"; x.shadowBlur=30; x.shadowOffsetY=14;
  x.drawImage(pizza,-265,690,560,560*pizza.naturalHeight/pizza.naturalWidth); x.drawImage(burger,PLW-300,745,500,500*burger.naturalHeight/burger.naturalWidth);
  /* QR Code */
  const Q=610, qx=M-Q/2, qy=625; x.fillStyle="#ffd90f"; caixa(x,qx-16,qy-16,Q+32,Q+32,58); x.fill(); x.shadowColor="transparent"; x.shadowBlur=0; x.shadowOffsetY=0;
  x.fillStyle="#fff"; caixa(x,qx,qy,Q,Q,44); x.fill();
  const q=qrcode(0,"M"); q.addData(linkPlaca(k)); q.make(); const n=q.getModuleCount(), md=Math.floor(Q/(n+6)), q0=Math.round(M-md*n/2), q1=Math.round(qy+Q/2-md*n/2); x.fillStyle="#1a0503";
  for(let r=0;r<n;r++) for(let l=0;l<n;l++) if(q.isDark(r,l)) x.fillRect(q0+l*md,q1+r*md,md,md);
  /* número da mesa */
  const t="MESA "+k; x.font='400 118px "Lilita One","Arial Black",Arial'; const w=Math.max(430,Math.min(PLW-160,x.measureText(t).width+120));
  x.shadowColor="rgba(60,0,0,.45)"; x.shadowOffsetY=10; x.fillStyle="#ffd90f"; caixa(x,M-w/2,1278,w,146,73); x.fill(); x.shadowColor="transparent"; x.shadowOffsetY=0; tx(t,1392,118,"#2b0803",null,w-80);
  tx("Aponte a câmera do celular",1486,42,"#fff","800"); tx("e peça sem sair da mesa!",1536,42,"#fff","800");
  /* faixa de listras da marca no rodapé */
  x.save(); x.translate(0,PLH); x.rotate(-Math.PI/2); const fw=72, fh=fx.naturalHeight*fw/fx.naturalWidth; for(let y=0;y<PLW;y+=fh) x.drawImage(fx,2,0,fx.naturalWidth-2,fx.naturalHeight,0,y,fw,fh); x.restore();
  return c; }
};
