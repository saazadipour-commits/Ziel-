// --- 1. Zeitwert-Berechnung (Time Value Logic) ---
// 1 Tag = 86.400 Sekunden
// 1 Sekunde = 10.000.000 $
// Gesamtwert eines Tages = 864.000.000.000 $ (864 Milliarden $)

const SECONDS_PER_DAY = 86400;
const VALUE_PER_SECOND = 10000000;
const TOTAL_DAY_VALUE = SECONDS_PER_DAY * VALUE_PER_SECOND;

function updateTimeValue() {
    const now = new Date();
    // Sekunden, die heute bereits vergangen sind (seit Mitternacht)
    const secondsPassed = (now.getHours() * 3600) + (now.getMinutes() * 60) + now.getSeconds();
    const secondsRemaining = SECONDS_PER_DAY - secondsPassed;

    // Wert der verbleibenden Zeit
    const currentValue = secondsRemaining * VALUE_PER_SECOND;
    
    // Angenommen, 30% der bisher vergangenen Zeit wurden "verschwendet" (z.B. durch Ablenkung)
    // Dies kann später durch echte Daten aus dem Schedule ersetzt werden.
    const wastedSeconds = Math.floor(secondsPassed * 0.3); 
    const wastedValue = wastedSeconds * VALUE_PER_SECOND;

    const formattedCurrent = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(currentValue);
    const formattedWasted = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(wastedValue);

    const timeValueEl = document.getElementById('timeValue');
    const wastedValueEl = document.getElementById('wastedValue');

    if(timeValueEl) timeValueEl.innerText = formattedCurrent;
    if(wastedValueEl) wastedValueEl.innerText = formattedWasted;
}

// Aktualisiere jede Sekunde
if (document.getElementById('timeValue')) {
    setInterval(updateTimeValue, 1000);
    updateTimeValue();
}

// --- 2. Chart.js Diagramme (Dashboard) ---
if (document.getElementById('dailyChart')) {
    // Täglicher Fortschritt (Beispielwerte basierend auf dem Plan)
    const ctxDaily = document.getElementById('dailyChart').getContext('2d');
    new Chart(ctxDaily, {
        type: 'bar',
        data: {
            labels: ['Herzchirurgie', 'Deutsch B2/C1', 'Sport', 'Unternehmen', 'Freizeit'],
            datasets: [{
                label: 'Stunden pro Tag (Ziel)',
                data: [4, 3, 1.5, 2, 1],
                backgroundColor: '#ffffff',
                borderColor: '#ffffff',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { labels: { color: '#ffffff' } }
            },
            scales: {
                y: { ticks: { color: '#888888' }, grid: { color: '#333333' } },
                x: { ticks: { color: '#888888' }, grid: { color: '#333333' } }
            }
        }
    });

    // Wöchentlicher Fortschritt
    const ctxWeekly = document.getElementById('weeklyChart').getContext('2d');
    new Chart(ctxWeekly, {
        type: 'line',
        data: {
            labels: ['Woche 1', 'Woche 2', 'Woche 3', 'Woche 4', 'Woche 5', 'Woche 6'],
            datasets: [{
                label: 'Produktivität (%)',
                data: [85, 88, 90, 92, 95, 98],
                borderColor: '#ffffff',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { labels: { color: '#ffffff' } }
            },
            scales: {
                y: { ticks: { color: '#888888' }, grid: { color: '#333333' }, min: 0, max: 100 },
                x: { ticks: { color: '#888888' }, grid: { color: '#333333' } }
            }
        }
    });
}

// --- 3. Wochenplan-Daten (Aus Ihrer Datei extrahiert) ---
const scheduleData = {
    "Samstag": [
        { time: "2:30", task: "Aufstehen / Zimmer aufräumen" },
        { time: "4:00", task: "Frühstück" },
        { time: "5:00", task: "Sport" },
        { time: "6:00", task: "Der Wortschatz und Leiter" },
        { time: "8:00", task: "Das Buch B2 Lektion 1" },
        { time: "10:00", task: "Das Buch B2 Lektion 2" },
        { time: "12:00", task: "Das Buch B2 Lektion 3" },
        { time: "14:00", task: "Das Buch B2 Lektion 4" },
        { time: "16:00", task: "Teil Lesen C1 / Gemüse und Obst" },
        { time: "18:00", task: "Überblick Buch mit Test R" }
    ],
    "Sonntag": [
        { time: "2:30", task: "Aufstehen / Zimmer aufräumen" },
        { time: "4:00", task: "Frühstück (zwei Eier)" },
        { time: "5:00", task: "Sport" },
        { time: "6:00", task: "Der Wortschatz und Leiter" },
        { time: "8:00", task: "Das Buch B2 Lektion 5" },
        { time: "10:00", task: "Das Buch B2 Lektion 6" },
        { time: "12:00", task: "Das Buch B2 Lektion 7" },
        { time: "14:00", task: "Das Buch B2 Lektion 8" },
        { time: "16:00", task: "Teil Hören C1 / Gemüse und Obst" },
        { time: "18:00", task: "Überblick Buch mit Test R" }
    ],
    "Montag": [
        { time: "2:30", task: "Aufstehen / Zimmer aufräumen" },
        { time: "4:00", task: "Frühstück" },
        { time: "5:00", task: "Sport" },
        { time: "6:00", task: "Der Wortschatz und Leiter" },
        { time: "8:00", task: "Das Buch B2 Lektion 9" },
        { time: "10:00", task: "Das Buch B2 Lektion 10" },
        { time: "12:00", task: "Das Buch B2 Lektion 11" },
        { time: "14:00", task: "Das Buch B2 Lektion 12" },
        { time: "16:00", task: "Teil Schreiben C1 / Gemüse und Obst" },
        { time: "18:00", task: "Überblick Buch mit Test R" }
    ],
    "Dienstag": [
        { time: "2:30", task: "Aufstehen / Zimmer aufräumen" },
        { time: "4:00", task: "Frühstück" },
        { time: "5:00", task: "Sport" },
        { time: "6:00", task: "Der Wortschatz und Leiter" },
        { time: "8:00", task: "Das Buch B2 Lektion 1" },
        { time: "10:00", task: "Das Buch B2 Lektion 2" },
        { time: "12:00", task: "Das Buch B2 Lektion 3" },
        { time: "14:00", task: "Das Buch B2 Lektion 4" },
        { time: "16:00", task: "Teil Sprechen C1 / Gemüse und Obst" },
        { time: "18:00", task: "Überblick Buch mit Test R" }
    ],
    "Mittwoch": [
        { time: "2:30", task: "Aufstehen / Zimmer aufräumen" },
        { time: "4:00", task: "Frühstück" },
        { time: "5:00", task: "Sport" },
        { time: "6:00", task: "Der Wortschatz und Leiter" },
        { time: "8:00", task: "Das Buch B2 Lektion 5" },
        { time: "10:00", task: "Das Buch B2 Lektion 6" },
        { time: "12:00", task: "Das Buch B2 Lektion 7" },
        { time: "14:00", task: "Das Buch B2 Lektion 8" },
        { time: "16:00", task: "Teil Sprechen C1 / Gemüse und Obst" },
        { time: "18:00", task: "Überblick Buch mit Test R" }
    ],
    "Donnerstag": [
        { time: "2:30", task: "Aufstehen / Zimmer aufräumen" },
        { time: "4:00", task: "Frühstück" },
        { time: "5:00", task: "Sport" },
        { time: "6:00", task: "Der Wortschatz und Leiter" },
        { time: "8:00", task: "Das Buch B2 Lektion 9" },
        { time: "10:00", task: "Das Buch B2 Lektion 10" },
        { time: "12:00", task: "Das Buch B2 Lektion 11" },
        { time: "14:00", task: "Das Buch B2 Lektion 12" },
        { time: "16:00", task: "Teil Schreiben C1 / Gemüse und Obst" },
        { time: "18:00", task: "Überblick Buch mit Test R" }
    ],
    "Freitag": [
        { time: "2:30", task: "Aufstehen / Zimmer aufräumen" },
        { time: "4:00", task: "Frühstück" },
        { time: "5:00", task: "Sport" },
        { time: "6:00", task: "Der Wortschatz und Leiter" },
        { time: "8:00", task: "Deutsche Film / Vorbereitung C1 Prüfung" },
        { time: "10:00", task: "Deutsch (Forschen über Studienkollege M Kurs)" },
        { time: "12:00", task: "Gemüse und Obst / Sport" },
        { time: "14:00", task: "Deutsche Film" },
        { time: "16:00", task: "Überblick Buch mit Test R" }
    ]
};

// --- 4. Render Wochenplan (Schedule Page) ---
if (document.getElementById('scheduleContainer')) {
    const container = document.getElementById('scheduleContainer');
    
    for (const [day, tasks] of Object.entries(scheduleData)) {
        const dayCard = document.createElement('div');
        dayCard.className = 'day-card';
        
        let tasksHTML = '';
        tasks.forEach(t => {
            tasksHTML += `
                <div class="task-item">
                    <span class="task-time">${t.time}</span>
                    <span>${t.task}</span>
                </div>
            `;
        });

        dayCard.innerHTML = `
            <h3>${day}</h3>
            <div>${tasksHTML}</div>
        `;
        
        container.appendChild(dayCard);
    }
}
