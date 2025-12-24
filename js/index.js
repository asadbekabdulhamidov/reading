import readings from './data.js';

const container = document.getElementById('reading-container');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const counter = document.getElementById('counter');

let currentIndex = 0;

function renderReading(index) {
  const reading = readings[index];

  container.innerHTML = `
      <section class="reading-card">
        <h2 class="reading-title">
          Reading ${reading.id}: ${reading.title}
        </h2>
  
        <div class="reading-text">
        <p>${reading.text}</p>
         
        </div>
  
        <div class="questions">
          <h4>Questions</h4>
          <ul>
            ${reading.questions.map((q) => `<li>${q}</li>`).join('')}
          </ul>
        </div>
      </section>
    `;

  counter.textContent = `Reading ${index + 1} / ${readings.length}`;

  prevBtn.disabled = index === 0;
  nextBtn.disabled = index === readings.length - 1;
}

// Tugmalar
nextBtn.addEventListener('click', () => {
  if (currentIndex < readings.length - 1) {
    currentIndex++;
    renderReading(currentIndex);
  }
});

prevBtn.addEventListener('click', () => {
  if (currentIndex > 0) {
    currentIndex--;
    renderReading(currentIndex);
  }
});

// Dastlab birinchi reading chiqadi
renderReading(currentIndex);
