// Ventana de muestra: enseña el mensaje que recibiría el negocio por WhatsApp.
// En una página real se cambia NUMERO y se abre wa.me con el mismo texto.
{
const css=`dialog.wa{border:0;padding:0;border-radius:22px;width:min(380px,calc(100vw - 32px));overflow:hidden;box-shadow:0 30px 80px #0006;font:16px/1.45 Figtree,system-ui,sans-serif;color:#0f1716;background:#e9e2d8}
dialog.wa::backdrop{background:#0009}
.wa header{background:#0b5c50;color:#fff;padding:14px 18px;display:flex;justify-content:space-between;align-items:center;font-weight:600}
.wa header button{all:unset;cursor:pointer;width:44px;height:44px;text-align:center;font-size:24px;margin:-8px -12px -8px 0}
.wa header button:focus-visible{outline:2px solid #fff}
.wa p.m{white-space:pre-line;background:#d8f7c8;margin:20px 16px 8px 44px;padding:12px 14px;border-radius:14px 4px 14px 14px;overflow-wrap:anywhere}
.wa small{display:block;padding:6px 20px 20px;font-size:14px;color:#4c4a45}
.kt{position:fixed;left:50%;bottom:max(12px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:90;background:#0b1110;color:#fff;border-radius:99px;font:600 14px/1 Jakarta,system-ui,sans-serif;display:flex;align-items:center;white-space:nowrap;box-shadow:0 8px 30px #0004}
.kt a{color:#fff;text-decoration:none;padding:15px 18px;border-radius:99px}.kt a+a{background:#94C4B4;color:#0b1110}`;
const s=document.createElement('style');s.textContent=css;document.head.append(s);
const d=document.createElement('dialog');d.className='wa';d.setAttribute('aria-label','Mensaje de muestra');
d.innerHTML='<header><span></span><button aria-label="Cerrar">×</button></header><p class="m"></p><small>Así llega el mensaje al WhatsApp del negocio. En esta muestra no se envía nada.</small>';
document.body.append(d);
d.querySelector('button').onclick=()=>d.close();
d.onclick=e=>{if(e.target===d)d.close()};
window.whats=(quien,texto)=>{d.querySelector('span').textContent=quien;d.querySelector('.m').textContent=texto;d.showModal()};
const k=document.createElement('div');k.className='kt';
k.innerHTML='<a href="/promo#ejemplos">Ver todas</a><a href="https://wa.me/523313851040?text='+encodeURIComponent('Hola, vi la página de muestra «'+(document.body.dataset.demo||'')+'» y quiero una para mi negocio.')+'">Quiero una así</a>';
document.body.append(k);
}
