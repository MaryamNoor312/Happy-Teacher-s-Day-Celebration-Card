 const btn = document.getElementById('celebrateBtn');
    const cake = document.getElementById('cake');

    btn.addEventListener('click', () => {
      cake.classList.add('show');
      const candleCount = 5;
      const spacing = 280 / (candleCount + 1);
      for (let i = 0; i < candleCount; i++) {
        const candle = document.createElement('div');
        candle.classList.add('candle');
        candle.style.left = 40 + spacing * (i + 1) + 'px';
        const flame = document.createElement('div');
        flame.classList.add('flame');
        candle.appendChild(flame);
        cake.appendChild(candle);
      }
      setInterval(() => {
        const balloon = document.createElement('div');
        balloon.classList.add('balloon');
        balloon.style.left = Math.random() * 100 + 'vw';
        balloon.style.background = `hsl(${Math.random() * 360}, 80%, 70%)`;
        const string = document.createElement('div');
        string.classList.add('string');
        string.innerHTML = `<svg viewBox='0 0 50 100'><path d='M25 0 Q15 20 25 40 Q35 60 25 80 Q15 100 25 120' stroke='#777' stroke-width='2' fill='none' /></svg>`;
        balloon.appendChild(string);
        document.body.appendChild(balloon);
        setTimeout(() => balloon.remove(), 9000);
      }, 500);
      for (let i = 0; i < 20; i++) {
        const ribbon = document.createElement('div');
        ribbon.classList.add('ribbon');
        ribbon.style.left = Math.random() * 100 + 'vw';
        ribbon.style.background = `linear-gradient(to bottom, hsl(${Math.random() * 360}, 80%, 70%), #fff)`;
        document.body.appendChild(ribbon);
        setTimeout(() => ribbon.remove(), 3000);
      }
    });