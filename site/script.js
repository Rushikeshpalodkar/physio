'use strict';
const form = document.querySelector('#contactForm');
if (form) {
  const date = form.elements.day;
  const today = new Intl.DateTimeFormat('en-CA', {timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
  const parts = Object.fromEntries(today.map(x=>[x.type,x.value]));
  date.min = parts.year+'-'+parts.month+'-'+parts.day;
  form.addEventListener('submit', event => {
    event.preventDefault();
    for (const key of ['name','area']) {
      const input = form.elements[key];
      input.setCustomValidity(input.value.trim() ? '' : 'Please enter a value.');
    }
    if (!form.reportValidity()) return;
    const lines = [form.dataset.hello];
    for (const key of ['name','problem','area','day','time']) {
      const input = form.elements[key];
      const val = input.value.trim();
      if (val) lines.push(form.querySelector('label[for="'+key+'"]').textContent+': '+val);
    }
    const url = new URL('https://wa.me/'+form.dataset.phone);
    url.searchParams.set('text',lines.join('\n'));
    window.location.assign(url.href);
  });
  for (const key of ['name','area']) form.elements[key].addEventListener('input',event=>event.target.setCustomValidity(''));
  form.hidden = false;
}
