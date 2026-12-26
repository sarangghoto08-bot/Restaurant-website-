
const nav=document.getElementById('nav'),toggle=document.getElementById('menuToggle');
if(toggle&&nav)toggle.addEventListener('click',()=>{nav.classList.toggle('open');toggle.setAttribute('aria-expanded',nav.classList.contains('open'));});
const form=document.getElementById('pageBooking');
if(form){const date=form.querySelector('[name="date"]');date.min=new Date().toISOString().slice(0,10);form.addEventListener('submit',e=>{e.preventDefault();document.getElementById('pageBookingMsg').textContent='Thank you! Your request is prepared. This demo does not send bookings; contact the restaurant to confirm.';form.reset();});}
