console.log("hello");
const buttonRef=document.getElementsByClassName('btn-book');
console.log(buttonRef);

function toggleMenu() {
  const h = document.getElementById('hamburger');
  const m = document.getElementById('mobileMenu');
  h.classList.toggle('open');
  m.classList.toggle('open');
}
function closeMenu() {
  document.getElementById('hamburger').classList.remove('open');
  document.getElementById('mobileMenu').classList.remove('open');
}

function calcBMI() {
  const h = parseFloat(document.getElementById('height').value);
  const w = parseFloat(document.getElementById('weight').value);
  const res = document.getElementById('bmiResult');
  if (!h || !w || h <= 0 || w <= 0) { res.className = 'bmi-result'; res.textContent = 'Please fill both height and weight!'; return; }
  const bmi = (w / ((h/100) ** 2)).toFixed(1);
  let cat='', emoji='';
  if(bmi<18.5){cat='Underweight';emoji='⚠️';}
  else if(bmi<25){cat='Normal Weight';emoji='✅';}
  else if(bmi<30){cat='Overweight';emoji='⚡';}
  else{cat='Obese';emoji='🔥';}
  res.className = 'bmi-result show';
  res.innerHTML = `${emoji} Your BMI: <strong>${bmi}</strong> — ${cat}<br><small style="color:var(--muted);font-size:12px">Join FYTBOX to reach your ideal BMI!</small>`;
}
document.getElementById('weight').addEventListener('keydown', e => { if(e.key==='Enter') calcBMI(); });

const observer = new IntersectionObserver((entries) => {
  entries.forEach(el => { if(el.isIntersecting) { el.target.style.opacity='1'; el.target.style.transform='translateY(0)'; } });
}, { threshold: 0.1 });