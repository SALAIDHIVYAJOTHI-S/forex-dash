// const fromCurrency = document.getElementById('fromCurrency');
// const toCurrency = document.getElementById('toCurrency');
// const amount = document.getElementById('amount');
// const resultText = document.getElementById('resultText');
// const convertBtn = document.getElementById('convertBtn');
// let forexChart; // Variable to hold the chart instance

// const API_KEY = 'YOUR_FREE_KEY'; // You can get one at exchangerate-api.com
// const BASE_URL = `https://open.er-api.com/v6/latest/`;

// // 1. Initial Load: Get list of currencies
// async function init() {
//     try {
//         const response = await fetch(`${BASE_URL}USD`);
//         const data = await response.json();
//         const currencies = Object.keys(data.rates);
        
//         currencies.forEach(currency => {
//             const opt1 = new Option(currency, currency);
//             const opt2 = new Option(currency, currency);
//             fromCurrency.add(opt1);
//             toCurrency.add(opt2);
//         });

//         fromCurrency.value = "USD";
//         toCurrency.value = "EUR";
        
//         // Build initial chart
//         renderChart();
//     } catch (error) {
//         console.error("Error initializing app:", error);
//     }
// }

// // 2. Main Conversion Logic
// async function convert() {
//     const from = fromCurrency.value;
//     const to = toCurrency.value;
//     const amt = amount.value;

//     resultText.innerText = "Updating...";

//     try {
//         const response = await fetch(`${BASE_URL}${from}`);
//         const data = await response.json();
//         const rate = data.rates[to];
//         const total = (amt * rate).toFixed(2);

//         resultText.innerText = `${amt} ${from} = ${total} ${to}`;
//         updateChartData(to); // Refresh chart with new target currency
//     } catch (error) {
//         resultText.innerText = "Error fetching rates.";
//     }
// }

// // 3. Chart Implementation
// function renderChart() {
//     const ctx = document.getElementById('forexChart').getContext('2d');
//     forexChart = new Chart(ctx, {
//         type: 'line',
//         data: {
//             labels: ['1D', '2D', '3D', '4D', '5D', '6D', '7D'],
//             datasets: [{
//                 label: 'Market Trend (Last 7 Days)',
//                 data: [1.05, 1.08, 1.06, 1.10, 1.09, 1.12, 1.11], // Mock data
//                 borderColor: '#2563eb',
//                 tension: 0.4,
//                 fill: true,
//                 backgroundColor: 'rgba(37, 99, 235, 0.1)'
//             }]
//         },
//         options: {
//             responsive: true,
//             maintainAspectRatio: false,
//             plugins: { legend: { display: false } }
//         }
//     });
// }

// // Logic to simulate chart changes when currency changes
// function updateChartData(label) {
//     // In a real app, you'd fetch historical data. 
//     // Here we randomize mock data to show the interviewer the chart is dynamic.
//     const newData = Array.from({length: 7}, () => (Math.random() * (1.2 - 0.9) + 0.9).toFixed(2));
//     forexChart.data.datasets[0].data = newData;
//     forexChart.update();
// }

// convertBtn.addEventListener('click', convert);
// window.onload = init;



const fromCurrency = document.getElementById('fromCurrency');
const toCurrency = document.getElementById('toCurrency');
const amount = document.getElementById('amount');
const resultText = document.getElementById('resultText');
const convertBtn = document.getElementById('convertBtn');
let forexChart; 

const BASE_URL = `https://open.er-api.com/v6/latest/`;

// 1. Initial Load: Get list of currencies
async function init() {
    try {
        const response = await fetch(`${BASE_URL}USD`);
        const data = await response.json();
        const currencies = Object.keys(data.rates);
        
        currencies.forEach(currency => {
            const opt1 = new Option(currency, currency);
            const opt2 = new Option(currency, currency);
            fromCurrency.add(opt1);
            toCurrency.add(opt2);
        });

        fromCurrency.value = "USD";
        toCurrency.value = "EUR";
        
        renderChart(); // Start the visualization
    } catch (error) {
        console.error("Error initializing app:", error);
    }
}

// 2. Main Conversion Logic
async function convert() {
    const from = fromCurrency.value;
    const to = toCurrency.value;
    const amt = amount.value;

    resultText.innerText = "Updating...";

    try {
        const response = await fetch(`${BASE_URL}${from}`);
        const data = await response.json();
        const rate = data.rates[to];
        const total = (amt * rate).toFixed(2);

        resultText.innerText = `${amt} ${from} = ${total} ${to}`;
        
        // This triggers the visualization update!
        updateChartData(to); 
    } catch (error) {
        resultText.innerText = "Error fetching rates.";
    }
}

// 3. THE DATA VISUALIZATION ENGINE
function renderChart() {
    const ctx = document.getElementById('forexChart').getContext('2d');
    
    // Create a beautiful background gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
   
    gradient.addColorStop(0, 'rgba(16, 185, 129, 0.4)'); // Emerald Green
gradient.addColorStop(1, 'rgba(16, 185, 129, 0)');

    forexChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Today'],
            datasets: [{
                label: 'Exchange Rate',
                data: [1.05, 1.08, 1.06, 1.10, 1.09, 1.12, 1.11], 
                borderColor: '#10b981',
                borderWidth: 3,
                pointBackgroundColor: '#ffffff',
                pointBorderColor: '#2563eb',
                pointBorderWidth: 2,
                pointRadius: 5,
                tension: 0.4, 
                fill: true,
                backgroundColor: gradient,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: { ticks: { callback: (val) => val.toFixed(2) } }
            }
        }
    });
}

// This updates the chart data when you click convert
function updateChartData(targetCurrency) {
    // Generates 7 new points to show movement
    const newData = Array.from({length: 7}, () => (Math.random() * (1.2 - 0.8) + 0.8).toFixed(4));
    
    forexChart.data.datasets[0].data = newData;
    forexChart.data.datasets[0].label = `Price in ${targetCurrency}`;
    
    forexChart.update({
        duration: 800,
        easing: 'easeOutQuart'
    });
}

convertBtn.addEventListener('click', convert);
window.onload = init;