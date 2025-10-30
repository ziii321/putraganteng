 // Hitungan mundur 3-2-1
let count = 3;
const opening = document.querySelector('.opening');
const card = document.querySelector('.card');
const counter = document.querySelector('.count');

const timer = setInterval(() => {
  count--;
  if (count > 0) counter.textContent = count;
  else {
    clearInterval(timer);
    opening.style.opacity = 0;
    setTimeout(() => {
      opening.remove();
      card.classList.remove('hidden');
      // Tambah balon hati
      ['💖','💕','💗','💝'].forEach((emoji,i)=>{
        const b = document.createElement('div');
        b.className = `balloon x${i+1}`;
        b.textContent = emoji;
        document.body.appendChild(b);
      });
    }, 500);
  }
}, 1000);

// Kejutan klik tombol
document.getElementById('surpriseBtn').addEventListener('click', () => {
  for (let i = 0; i < 30; i++) createHeart();
});
function createHeart() {
  const h = document.createElement('div');
  h.innerHTML = '❤️';
  h.style.position = 'fixed';
  h.style.left = Math.random() * 100 + 'vw';
  h.style.top = '100vh';
  h.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
  h.style.pointerEvents = 'none';
  h.style.animation = 'floatUp 3s forwards ease-out';
  document.body.appendChild(h);
  setTimeout(() => h.remove(), 3000);
}
const style = document.createElement('style');
style.textContent = `
  @keyframes floatUp {
    0% {transform:translateY(0) scale(1);opacity:1;}
    100%{transform:translateY(-120vh) scale(1.5);opacity:0;}
  }`;
document.head.appendChild(style);