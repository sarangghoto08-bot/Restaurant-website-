const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const nav = $('#nav'), toggle = $('#menuToggle');
toggle.addEventListener('click', () => { const open=nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', open); toggle.textContent=open?'×':'☰'; });
$$('#nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰'}));
$('#year').textContent = new Date().getFullYear();

$$('.filter').forEach(btn=>btn.addEventListener('click',()=>{
  $$('.filter').forEach(b=>b.classList.remove('active')); btn.classList.add('active');
  const cat=btn.dataset.filter;
  $$('.dish').forEach(d=>d.hidden=cat!=='all' && d.dataset.category!==cat);
}));

let cart=[];
const toast=(message)=>{const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>el.classList.remove('show'),2300)};
function renderCart(){
  $('#cartCount').textContent=cart.reduce((n,x)=>n+x.qty,0);
  const items=$('#orderItems');
  if(!cart.length){items.innerHTML='<p>Your order is empty. Add a dish from the menu.</p>'}
  else items.innerHTML=cart.map((x,i)=>`<div class="order-line"><span>${x.name} × ${x.qty}</span><span>Rs. ${x.price*x.qty} <button data-remove="${i}" aria-label="Remove ${x.name}">✕</button></span></div>`).join('');
  $('#orderTotal').textContent='Rs. '+cart.reduce((n,x)=>n+x.price*x.qty,0).toLocaleString('en-PK');
}
$$('.add-btn').forEach(btn=>btn.addEventListener('click',()=>{
  const item=cart.find(x=>x.name===btn.dataset.name);
  if(item)item.qty++;else cart.push({name:btn.dataset.name,price:Number(btn.dataset.price),qty:1});
  renderCart();toast(btn.dataset.name+' added to your order');
}));
function openOrder(){renderCart();$('#orderModal').classList.add('open');$('#orderModal').setAttribute('aria-hidden','false')}
function closeOrder(){$('#orderModal').classList.remove('open');$('#orderModal').setAttribute('aria-hidden','true')}
$('#viewOrder').addEventListener('click',openOrder);$('#closeOrder').addEventListener('click',closeOrder);
$('#orderModal').addEventListener('click',e=>{if(e.target.id==='orderModal')closeOrder()});
$('#orderItems').addEventListener('click',e=>{const b=e.target.closest('[data-remove]');if(b){cart.splice(Number(b.dataset.remove),1);renderCart()}});
$('#checkoutBtn').addEventListener('click',()=>{if(!cart.length){toast('Please add a dish first');return}toast('Demo checkout — connect a secure ordering system to accept orders.');});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeOrder()});

const bookingDate=$('input[name="date"]');
const today=new Date();bookingDate.min=[today.getFullYear(),String(today.getMonth()+1).padStart(2,'0'),String(today.getDate()).padStart(2,'0')].join('-');
$('#bookingForm').addEventListener('submit',e=>{
  e.preventDefault();const data=Object.fromEntries(new FormData(e.target).entries());
  $('#bookingSuccess').style.display='block';
  $('#bookingSuccess').textContent=`Thanks, ${data.name}! Your request for ${data.guests} on ${data.date} at ${data.time} has been prepared. This demo does not send bookings; contact the restaurant to confirm.`;
  e.target.reset();
});
const reviews=[
  ['“Beautiful flavours, generous hospitality and a lovely atmosphere. A place we always enjoy coming back to.”','A happy guest','A'],
  ['“The food was fresh, full of flavour and beautifully presented. A wonderful place for a family dinner.”','Family guest','F'],
  ['“Warm service and a menu with something for everyone. We had a really lovely evening.”','Local visitor','L']
];let reviewIndex=0;
function showReview(){const r=reviews[reviewIndex];$('#reviewText').textContent=r[0];$('#reviewName').textContent=r[1];$('#reviewInitial').textContent=r[2]}
$('#prevReview').addEventListener('click',()=>{reviewIndex=(reviewIndex+reviews.length-1)%reviews.length;showReview()});
$('#nextReview').addEventListener('click',()=>{reviewIndex=(reviewIndex+1)%reviews.length;showReview()});
$('#newsletterForm').addEventListener('submit',e=>{e.preventDefault();$('#newsletterMessage').textContent='Thank you for your interest! Connect an email service to collect subscribers.';e.target.reset()});
