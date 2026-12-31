let cart=JSON.parse(localStorage.getItem('cm_cart')||'[]');
function save(){localStorage.setItem('cm_cart',JSON.stringify(cart));render()}
function add(n,p){cart.push({n,p});save()}
function render(){let t=cart.reduce((a,c)=>a+c.p,0);let el=document.getElementById('cartbar');if(el)el.innerHTML=cart.length?`🛒 ${cart.length} producto(s) · ${t.toFixed(2).replace('.',',')} € ${t>=30?'· ¡Envío gratis! 🎉':'· faltan '+(30-t).toFixed(2).replace('.',',')+' € para envío gratis'} <button onclick="order()">Pedir por WhatsApp</button>`:'Envío gratis desde 30 € 🚚'}
function order(){let t=cart.reduce((a,c)=>a+c.p,0);let m='Hola CUBIKO MARBLES, quiero pedir:\n'+cart.map(c=>'• '+c.n+' '+c.p.toFixed(2).replace('.',',')+' €').join('\n')+'\nTotal: '+t.toFixed(2).replace('.',',')+' €';window.open('https://wa.me/34639110097?text='+encodeURIComponent(m))}
document.addEventListener('DOMContentLoaded',render);