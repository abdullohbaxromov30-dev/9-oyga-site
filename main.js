// Har qanday sahifada Hamburg tugmasi va rasmini almashtirish kodi
function initMobileMenu() {
  const hamburgBtn = document.querySelector(".Hamburg-btn");
  const navsHero = document.querySelector(".navs-hero");

  if (hamburgBtn && navsHero) {

    const newBtn = hamburgBtn.cloneNode(true);
    hamburgBtn.parentNode.replaceChild(newBtn, hamburgBtn);

    newBtn.addEventListener("click", (e) => {
      e.preventDefault();
      

      navsHero.classList.toggle("active");
      

      newBtn.classList.toggle("active-btn");
    });
  }
}


if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initMobileMenu);
} else {
  initMobileMenu();
}


function togglePass() {
      const input = document.getElementById('pass-field');
      if (input.type === 'password') {
        input.type = 'text';
      } else {
        input.type = 'password';
      }
    }

     function toggleFormPass() {
      const input = document.getElementById('form-pass-field');
      if (input.type === 'password') {
        input.type = 'text';
      } else {
        input.type = 'password';
      }
    }


    function toggleMagmaPass() {
      const el = document.getElementById('magma-pass');
      const eye = document.querySelector('.magma-eye');
      if (el.type === 'password') {
        el.type = 'text';
        eye.classList.add('viewing');
      } else {
        el.type = 'password';
        eye.classList.remove('viewing');
      }
    }

    function animateCounter(input) {
      input.style.transform = 'scale(1.25)';
      setTimeout(() => input.style.transform = 'scale(1)', 150);
    }

    const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

let dots = [];
const gap = 30; 
const mouse = { x: null, y: null, radius: 100 };

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  initDots();
}

function initDots() {
  dots = [];
  for (let x = gap / 2; x < canvas.width; x += gap) {
    for (let y = gap / 2; y < canvas.height; y += gap) {
      dots.push({ x, y, baseX: x, baseY: y, size: 2 });
    }
  }
}

window.addEventListener('mousemove', (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

window.addEventListener('mouseleave', () => {
  mouse.x = null;
  mouse.y = null;
});

window.addEventListener('resize', resizeCanvas);

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  for (let i = 0; i < dots.length; i++) {
    let dot = dots[i];
    
    if (mouse.x !== null && mouse.y !== null) {
      let dx = mouse.x - dot.baseX;
      let dy = mouse.y - dot.baseY;
      let distance = Math.sqrt(dx * dx + dy * dy);
      
      if (distance < mouse.radius) {
        
        let force = (mouse.radius - distance) / mouse.radius;
        let angle = Math.atan2(dy, dx);
        
        dot.x = dot.baseX - Math.cos(angle) * force * 15;
        dot.y = dot.baseY - Math.sin(angle) * force * 15;
        
       
        dot.size = 2 + force * 4; 
      } else {
       
        dot.x += (dot.baseX - dot.x) * 0.1;
        dot.y += (dot.baseY - dot.y) * 0.1;
        dot.size += (2 - dot.size) * 0.1;
      }
    } else {
      
      dot.x += (dot.baseX - dot.x) * 0.1;
      dot.y += (dot.baseY - dot.y) * 0.1;
      dot.size += (2 - dot.size) * 0.1;
    }
    
    // Nuqtalarni chizish
    ctx.beginPath();
    ctx.arc(dot.x, dot.y, dot.size, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(38, 230, 255, 0.35)'; 
    ctx.fill();
  }
  
  requestAnimationFrame(animate);
}

resizeCanvas();
animate();


document.getElementById('tg-feedback-form').addEventListener('submit', function(e) {
  e.preventDefault();

  const botToken = "8881746729:AAGBuf1P1ZVccCr7TXc64if3I-5ICQzqzrE";
  const chatId = "8197272949";

  const name = document.getElementById('user-name').value;
  const message = document.getElementById('user-message').value;
  const statusEl = document.getElementById('form-status');

  const text = `🚀 *Yangi Tavsiya*\n\n👤 *Ism:* ${name}\n📝 *Fikr:* ${message}`;

  const url = `https://api.telegram.org/bot${botToken}/sendMessage`;

  statusEl.textContent = "Yuborilmoqda...";
  statusEl.className = "status-message";

  fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      chat_id: chatId,
      text: text,
      parse_mode: 'Markdown'
    })
  })
  .then(response => {
    if (response.ok) {
      statusEl.textContent = "✓ Tavsiya muvaffaqiyatli yuborildi! Rahmat.";
      statusEl.className = "status-message success";
      document.getElementById('tg-feedback-form').reset();
    } else {
      statusEl.textContent = "❌ Xatolik yuz berdi. Qaytadan urinib ko'ring.";
      statusEl.className = "status-message error";
    }
  })
  .catch(error => {
    statusEl.textContent = "❌ Tarmoq xatoligi. Internetni tekshiring.";
    statusEl.className = "status-message error";
  });
});