const moistureEl = document.getElementById('moisture');
const phEl = document.getElementById('ph');
const recommendationList = document.getElementById('recommendationList');

function getRandom(min, max) { return Math.random() * (max - min) + min; }

const moistureCtx = document.getElementById('moistureChart').getContext('2d');
const phCtx = document.getElementById('phChart').getContext('2d');

function createChart(ctx, label, color, min, max) {
  return new Chart(ctx, {
    type: 'line',
    data: { labels: [], datasets: [{ label: label, data: [], borderColor: color, fill: false, tension: 0.2 }] },
    options: {
      responsive: true,
      animation: false,
      scales: { y: { beginAtZero: true, suggestedMin: min, suggestedMax: max } },
      plugins: { legend: { display: true } }
    }
  });
}

const moistureChart = createChart(moistureCtx, 'Moisture (%)', '#2e7d32', 0, 100);
const phChart = createChart(phCtx, 'Soil pH', '#ff9800', 0, 14);

function generateRecommendations(moisture, ph) {
  const recs = [];
  if (moisture < 40) recs.push({ text: "Soil moisture is low: Consider irrigating your crops.", severity: "critical" });
  else if (moisture > 70) recs.push({ text: "Soil moisture is high: Avoid overwatering.", severity: "caution" });
  else recs.push({ text: "Soil moisture is optimal.", severity: "optimal" });

  if (ph < 5.5) recs.push({ text: "Soil pH is low: Consider adding lime.", severity: "critical" });
  else if (ph > 7.5) recs.push({ text: "Soil pH is high: Consider adding sulfur or organic matter.", severity: "caution" });
  else recs.push({ text: "Soil pH is within optimal range.", severity: "optimal" });

  return recs;
}

function updateData() {
  const time = new Date().toLocaleTimeString();
  const moisture = parseFloat(getRandom(30, 80).toFixed(0));
  const ph = parseFloat(getRandom(5, 7).toFixed(2));

  moistureEl.innerText = moisture;
  phEl.innerText = ph;

  function updateChart(chart, value) {
    chart.data.labels.push(time);
    chart.data.datasets[0].data.push(value);
    if (chart.data.labels.length > 10) {
      chart.data.labels.shift();
      chart.data.datasets[0].data.shift();
    }
    chart.update();
  }

  updateChart(moistureChart, moisture);
  updateChart(phChart, ph);

  const recs = generateRecommendations(moisture, ph);
  recommendationList.innerHTML = "";
  recs.forEach(r => {
    const li = document.createElement("li");
    li.innerText = r.text;
    if (r.severity === "optimal") li.classList.add("recommendation-optimal");
    else if (r.severity === "caution") li.classList.add("recommendation-caution");
    else li.classList.add("recommendation-critical");
    recommendationList.appendChild(li);
  });
}

setInterval(updateData, 2000);
updateData();

// Service Worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js')
    .then(() => console.log('Service Worker Registered'))
    .catch(err => console.log('Service Worker Error:', err));
}
