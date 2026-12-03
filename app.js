// --- 1. صفحه ورودی ---
setTimeout(() => {
    const intro = document.getElementById('intro-overlay');
    if (intro) intro.style.display = 'none';
}, 10000);

// --- 2. محاسبات زمان ---
const SECONDS_PER_DAY = 86400;
const VALUE_PER_SECOND = 10000000;

function updateTimeValue() {
    const now = new Date();
    const secondsPassed = (now.getHours() * 3600) + (now.getMinutes() * 60) + now.getSeconds();
    const secondsRemaining = SECONDS_PER_DAY - secondsPassed;

    const currentValue = secondsRemaining * VALUE_PER_SECOND;
    const wastedSeconds = Math.floor(secondsPassed * 0.2);
    const wastedValue = wastedSeconds * VALUE_PER_SECOND;

    const format = (val) => new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

    if (document.getElementById('timeValue')) document.getElementById('timeValue').innerText = format(currentValue);
    if (document.getElementById('wastedValue')) document.getElementById('wastedValue').innerText = format(wastedValue);
}
if (document.getElementById('timeValue')) {
    setInterval(updateTimeValue, 1000);
    updateTimeValue();
}

// --- 3. نمودارهای حرفه‌ای (Chart.js) ---
if (document.getElementById('dailyChart')) {
    // گرادیانت برای نمودار خطی
    const ctxWeekly = document.getElementById('weeklyChart').getContext('2d');
    const gradient = ctxWeekly.createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 0.4)');
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0.0)');

    // نمودار ستونی
    new Chart(document.getElementById('dailyChart').getContext('2d'), {
        type: 'bar',
        data: {
            labels: ['Chirurgie', 'Deutsch', 'Sport', 'Business', 'Freizeit'],
            datasets: [{ 
                label: 'Stunden pro Tag', 
                data: [4, 3, 1.5, 2, 1], 
                backgroundColor: '#ffffff', 
                borderRadius: 8,
                barThickness: 40
            }]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            plugins: { legend: { labels: { color: '#fff', font: { family: 'Montserrat' } } } },
            scales: {
                y: { ticks: { color: '#888' }, grid: { color: 'rgba(255,255,255,0.05)' } },
                x: { ticks: { color: '#888' }, grid: { display: false } }
            }
        }
    });

    // نمودار خطی (پیشرفت)
    new Chart(ctxWeekly, {
        type: 'line',
        data: {
            labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'],
            datasets: [{ 
                label: 'Produktivität (%)', 
                data: [70, 75, 82, 85, 88, 92, 95, 98], 
                borderColor: '#ffffff', 
                backgroundColor: gradient, 
                borderWidth: 3,
                pointBackgroundColor: '#000',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 5,
                fill: true, 
                tension: 0.4 
            }]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            plugins: { legend: { labels: { color: '#fff', font: { family: 'Montserrat' } } } },
            scales: {
                y: { ticks: { color: '#888' }, grid: { color: 'rgba(255,255,255,0.05)' } },
                x: { ticks: { color: '#888' }, grid: { color: 'rgba(255,255,255,0.05)' } }
            }
        }
    });
}

// --- 4. مدیریت برنامه‌ها و هفته‌ها ---
// در اینجا برنامه هفته اول را قرار داده‌ام. برای هفته‌های دیگر کافیست کپی کنید و تغییر دهید.
const scheduleData = {
    "1": {
        "Samstag": [
            { time: "2:30", task: "Aufstehen / Zimmer aufräumen" },
            { time: "4:00", task: "Frühstück" },
            { time: "5:00", task: "Sport" },
            { time: "6:00", task: "Der Wortschatz und Leiter" },
            { time: "8:00", task: "Das Buch B2 Lektion 1" },
            { time: "16:00", task: "Teil Lesen C1 / Gemüse und Obst" }
        ],
        "Sonntag": [
            { time: "2:30", task: "Aufstehen / Zimmer aufräumen" },
            { time: "4:00", task: "Frühstück (zwei Eier)" },
            { time: "5:00", task: "Sport" },
            { time: "8:00", task: "Das Buch B2 Lektion 5" }
        ],
        "Montag": [
            { time: "2:30", task: "Aufstehen / Zimmer aufräumen" },
            { time: "8:00", task: "Das Buch B2 Lektion 9" }
        ]
    },
    "2": {
        "Samstag": [ { time: "2:30", task: "Woche 2 Start - Aufstehen" } ],
        "Sonntag": [ { time: "4:00", task: "Woche 2 - Frühstück" } ]
        // شما می‌توانید بقیه روزهای هفته دوم را اینجا اضافه کنید
    },
    // هفته‌های 3 تا 12 را به همین شکل اضافه کنید...
};

let currentWeek = "1";

function renderSchedule(week) {
    const container = document.getElementById('scheduleContainer');
    if (!container) return;
    
    container.innerHTML = ''; // پاک کردن برنامه قبلی
    const weekData = scheduleData[week];
    
    if (!weekData) {
        container.innerHTML = `<p style="text-align:center; width:100%; grid-column: 1/-1; color:#888;">Für diese Woche sind noch keine Daten eingetragen.</p>`;
        return;
    }

    const savedTasks = JSON.parse(localStorage.getItem('azadipour_tasks')) || {};

    for (const [day, tasks] of Object.entries(weekData)) {
        const dayCard = document.createElement('div');
        dayCard.className = 'day-card';
        
        let tasksHTML = '';
        tasks.forEach((t, index) => {
            const taskId = `w${week}-${day}-${index}`;
            const isChecked = savedTasks[taskId] ? 'checked' : '';
            
            tasksHTML += `
                <div class="task-item">
                    <input type="checkbox" class="task-checkbox" data-id="${taskId}" ${isChecked}>
                    <div class="task-content">
                        <span class="task-time">${t.time}</span>
                        <span class="task-name">${t.task}</span>
                    </div>
                </div>
            `;
        });

        dayCard.innerHTML = `<h3>${day}</h3>${tasksHTML}`;
        container.appendChild(dayCard);
    }

    // دوباره چک‌باکس‌ها را فعال می‌کنیم
    document.querySelectorAll('.task-checkbox').forEach(box => {
        box.addEventListener('change', (e) => {
            const id = e.target.getAttribute('data-id');
            const currentSaved = JSON.parse(localStorage.getItem('azadipour_tasks')) || {};
            currentSaved[id] = e.target.checked;
            localStorage.setItem('azadipour_tasks', JSON.stringify(currentSaved));
        });
    });
}

if (document.getElementById('scheduleContainer')) {
    // رندر اولیه هفته 1
    renderSchedule(currentWeek);

    // دکمه‌های هفته
    document.querySelectorAll('.week-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            // حذف کلاس active از همه
            document.querySelectorAll('.week-btn').forEach(b => b.classList.remove('active'));
            // اضافه کردن کلاس active به دکمه کلیک شده
            e.target.classList.add('active');
            
            // تغییر هفته و رندر مجدد
            currentWeek = e.target.getAttribute('data-week');
            renderSchedule(currentWeek);
        });
    });
}
