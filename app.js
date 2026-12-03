/* =========================================
   DR. SINA AZADIPOUR - DASHBOARD LOGIC
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
    // --- 1. Intro Overlay Logic (10 Seconds) ---
    const introOverlay = document.getElementById('intro-overlay');
    if (introOverlay) {
        setTimeout(() => {
            introOverlay.style.opacity = '0';
            introOverlay.style.visibility = 'hidden';
            setTimeout(() => introOverlay.remove(), 2000); // Remove from DOM after fade
        }, 10000);
    }

    // --- 2. Time Value Calculation ---
    const SECONDS_PER_DAY = 86400;
    const VALUE_PER_SECOND = 10000000;
    
    const timeValueEl = document.getElementById('timeValue');
    const wastedValueEl = document.getElementById('wastedValue');

    function updateTimeValue() {
        if (!timeValueEl || !wastedValueEl) return;

        const now = new Date();
        const secondsPassed = (now.getHours() * 3600) + (now.getMinutes() * 60) + now.getSeconds();
        const secondsRemaining = SECONDS_PER_DAY - secondsPassed;

        const currentValue = secondsRemaining * VALUE_PER_SECOND;
        const wastedSeconds = Math.floor(secondsPassed * 0.2); // Assume 20% wasted
        const wastedValue = wastedSeconds * VALUE_PER_SECOND;

        const formatCurrency = (val) => new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
        
        timeValueEl.innerText = formatCurrency(currentValue);
        wastedValueEl.innerText = formatCurrency(wastedValue);
    }

    if (timeValueEl) {
        setInterval(updateTimeValue, 1000);
        updateTimeValue();
    }

    // --- 3. Chart.js Initialization ---
    const dailyChartCanvas = document.getElementById('dailyChart');
    const weeklyChartCanvas = document.getElementById('weeklyChart');

    if (dailyChartCanvas && weeklyChartCanvas) {
        // Weekly Chart Gradient
        const ctxWeekly = weeklyChartCanvas.getContext('2d');
        const gradient = ctxWeekly.createLinearGradient(0, 0, 0, 400);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 0.4)');
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0.0)');

        new Chart(dailyChartCanvas.getContext('2d'), {
            type: 'bar',
            data: {
                labels: ['Heart Surgery', 'German B2/C1', 'Sport', 'Business', 'Leisure'],
                datasets: [{ label: 'Hours/Day', data: [4, 3, 1.5, 2, 1], backgroundColor: '#ffffff', borderRadius: 8, barThickness: 40 }]
            },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#fff' } } }, scales: { y: { ticks: { color: '#888' }, grid: { color: 'rgba(255,255,255,0.05)' } }, x: { ticks: { color: '#888' }, grid: { display: false } } } }
        });

        new Chart(ctxWeekly, {
            type: 'line',
            data: {
                labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6'],
                datasets: [{ label: 'Productivity (%)', data: [70, 75, 82, 85, 88, 92], borderColor: '#ffffff', backgroundColor: gradient, borderWidth: 3, pointBackgroundColor: '#000', pointBorderColor: '#fff', pointBorderWidth: 2, pointRadius: 5, fill: true, tension: 0.4 }]
            },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#fff' } } }, scales: { y: { ticks: { color: '#888' }, grid: { color: 'rgba(255,255,255,0.05)' } }, x: { ticks: { color: '#888' }, grid: { color: 'rgba(255,255,255,0.05)' } } } }
        });
    }

    // --- 4. Schedule Data (Weeks 1 to 5) ---
    const defaultScheduleData = {
        "1": {
            "Samstag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "4:00", task: "Frühstück" }, { time: "5:00", task: "Sport" }, { time: "6:00", task: "Der Wortschatz und Leiter" }, { time: "8:00", task: "Das Buch B2 Lektion 1" }, { time: "16:00", task: "Teil Lesen C1 / Gemüse und Obst" }],
            "Sonntag": [{ time: "2:30", task: "Aufstehen" }, { time: "4:00", task: "Frühstück" }, { time: "5:00", task: "Sport" }, { time: "8:00", task: "Das Buch B2 Lektion 5" }]
        },
        "2": {
            "Samstag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:50", task: "Das Buch C1 Lektion 1" }, { time: "9:00", task: "Teil Lesen C1" }, { time: "11:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Sonntag": [{ time: "2:30", task: "Aufstehen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:50", task: "Das Buch C1 Lektion 1" }, { time: "9:00", task: "Teil Hören C1" }, { time: "11:00", task: "Gemüse und Obst" }],
            "Montag": [{ time: "2:30", task: "Aufstehen" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Das Buch C1 Lektion 1" }, { time: "9:00", task: "Teil Schreiben C1" }, { time: "10:00", task: "Gemüse und Obst" }, { time: "11:00", task: "Überblick Buch mit Test R" }],
            "Dienstag": [{ time: "2:30", task: "Aufstehen" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Das Buch C1 Lektion 1" }, { time: "9:00", task: "Teil Sprechen C1" }, { time: "10:00", task: "Gemüse und Obst" }],
            "Mittwoch": [{ time: "2:30", task: "Aufstehen" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:50", task: "Buch Uni Sicher" }, { time: "10:00", task: "Teil Sprechen C1" }, { time: "11:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Donnerstag": [{ time: "2:30", task: "Aufstehen" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:50", task: "Buch Uni Sicher" }, { time: "10:00", task: "Teil Schreiben C1" }, { time: "11:00", task: "Gemüse und Obst" }],
            "Freitag": [{ time: "2:30", task: "Aufstehen" }, { time: "2:40", task: "Frühstück" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:50", task: "Deutsche Film / Vorbereitung C1 Prüfung" }, { time: "10:00", task: "Forschen über Studienkollege M Kurs" }, { time: "12:00", task: "Gemüse und Obst" }, { time: "14:00", task: "Deutsche Film" }]
        },
        "3": {
            "Samstag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:50", task: "Buch Uni Sicher" }, { time: "10:00", task: "Teil Lesen C1" }, { time: "11:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Sonntag": [{ time: "2:30", task: "Aufstehen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:50", task: "Buch Uni Sicher" }, { time: "10:00", task: "Teil Hören C1" }, { time: "11:00", task: "Gemüse und Obst" }],
            "Montag": [{ time: "2:30", task: "Aufstehen" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:50", task: "Buch Uni Sicher" }, { time: "10:00", task: "Teil Schreiben C1" }, { time: "11:00", task: "Gemüse und Obst" }]
        },
        "4": {
            "Samstag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:50", task: "Wortschatz C1 Bammoz / Teil Lesen C1" }, { time: "7:00", task: "Zeitung Medizin lesen" }, { time: "8:00", task: "Prüfung Zertifikat C1 (Lesen, Hören, Schreiben, Sprechen)" }, { time: "10:00", task: "Gemüse und Obst / Sprechen Übungen" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Sonntag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:50", task: "Vorbereitung Prüfung Mathematik FSP" }, { time: "6:00", task: "Vorbereitung Prüfung Chemie FSP" }, { time: "8:00", task: "Vorbereitung Prüfung Biologie FSP" }, { time: "9:00", task: "Vorbereitung Prüfung Physik FSP" }, { time: "10:00", task: "Teil Hören C1" }, { time: "11:00", task: "Gemüse und Obst / Sprechen Übungen" }],
            "Montag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Planen Schreiben und Business Plan / E-Mail Firma Medikament" }, { time: "7:00", task: "Prüfung Zertifikat C1 (Lesen, Hören, Schreiben, Sprechen)" }, { time: "10:00", task: "Gemüse und Obst / Applay Studienkollege" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Dienstag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Vorbereitung Prüfung Mathematik FSP" }, { time: "6:00", task: "Vorbereitung Prüfung Physik FSP" }, { time: "7:00", task: "Vorbereitung Prüfung Chemie FSP" }, { time: "8:00", task: "Vorbereitung Prüfung Biologie FSP" }, { time: "10:00", task: "Teil Sprechen C1" }, { time: "11:00", task: "Gemüse und Obst / Applay Studienkollege" }],
            "Mittwoch": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Es geht um Zukunft mit GPT sprechen" }, { time: "8:00", task: "Prüfung Zertifikat C1 (Lesen, Hören, Schreiben, Sprechen)" }, { time: "10:00", task: "Gemüse und Obst / Sprechen Übungen" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Donnerstag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Vorbereitung Prüfung Mathematik FSP" }, { time: "6:00", task: "Vorbereitung Prüfung Physik FSP" }, { time: "7:00", task: "Vorbereitung Prüfung Chemie FSP" }, { time: "8:00", task: "Vorbereitung Prüfung Biologie FSP" }, { time: "10:00", task: "Teil Hören C1" }, { time: "11:00", task: "Gemüse und Obst / Applay Studienkollege" }],
            "Freitag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Deutsche Film / Vorbereitung C1 Prüfung" }, { time: "7:00", task: "Forschen über Medikament und Business Plan" }, { time: "10:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Deutsche Film" }, { time: "14:00", task: "Überblick Buch mit Test R" }]
        },
        "5": {
            "Samstag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:50", task: "Wortschatz C1 Bammoz / Teil Lesen" }, { time: "6:00", task: "Zeitung Medizin lesen" }, { time: "7:00", task: "Zeitung Medizin lesen" }, { time: "8:00", task: "Prüfung Zertifikat C1 (Lesen, Hören, Schreiben, Sprechen)" }, { time: "10:00", task: "Gemüse und Obst / Sprechen Übungen" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Sonntag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Vorbereitung Prüfung Mathematik FSP" }, { time: "5:00", task: "Vorbereitung Prüfung Mathematik FSP" }, { time: "6:00", task: "Vorbereitung Prüfung Chemie FSP" }, { time: "7:00", task: "Vorbereitung Prüfung Chemie FSP" }, { time: "8:00", task: "Vorbereitung Prüfung Biologie FSP" }, { time: "9:00", task: "Vorbereitung Prüfung Biologie FSP / Physik FSP" }, { time: "10:00", task: "Teil Hören C1" }, { time: "11:00", task: "Gemüse und Obst / Sprechen Übungen" }],
            "Montag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Planen Schreiben und Business Plan / E-Mail Firma Medikament" }, { time: "7:00", task: "Prüfung Zertifikat Lesen C1" }, { time: "8:00", task: "Prüfung Zertifikat Hören / Schreiben / Sprechen C1" }, { time: "10:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Dienstag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Vorbereitung Prüfung Mathematik FSP" }, { time: "5:00", task: "Vorbereitung Prüfung Mathematik FSP" }, { time: "6:00", task: "Vorbereitung Prüfung Chemie FSP" }, { time: "7:00", task: "Vorbereitung Prüfung Biologie / Physik FSP" }, { time: "8:00", task: "Vorbereitung Prüfung Physik FSP" }, { time: "9:00", task: "Teil Sprechen C1" }, { time: "10:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Mittwoch": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Zeitung über Bobatik Herzchirurg" }, { time: "5:00", task: "Zeitung über Bobatik Herzchirurg" }, { time: "6:00", task: "Zeitung über Bobatik Herzchirurg" }, { time: "7:00", task: "Die Prüfung Zertifikat Lesen C1" }, { time: "8:00", task: "Die Prüfung Zertifikat Hören C1" }, { time: "9:00", task: "Die Prüfung Zertifikat Sprechen C1" }, { time: "10:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Donnerstag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Der Business Plan und Firma kontrollieren" }, { time: "5:00", task: "Teil Sprechen C1" }, { time: "6:00", task: "Teil Sprechen C1" }, { time: "7:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Freitag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Deutsch (Wortschatz und Leiter)" }, { time: "4:00", task: "Business Plan und Artikel Schreiben oder mit anderer Company arbeiten" }, { time: "7:00", task: "Musik" }, { time: "8:00", task: "Sport (Forschen über Studienkollege M Kurs)" }, { time: "10:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Deutsche Film" }, { time: "14:00", task: "Überblick Buch mit Test R" }]
        }
    };

    // --- 5. Schedule Rendering Logic ---
    let currentWeek = "1";

    // Get schedule from LocalStorage (allows editing) or use defaults
    function getSchedule() {
        const saved = localStorage.getItem('azadipour_schedule');
        return saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(defaultScheduleData));
    }

    function renderSchedule(week) {
        const container = document.getElementById('scheduleContainer');
        if (!container) return;
        
        container.innerHTML = '';
        const schedule = getSchedule();
        const weekData = schedule[week];
        
        if (!weekData) {
            container.innerHTML = `<p style="text-align:center; width:100%; grid-column: 1/-1; color:#888;">No data available for Week ${week}.</p>`;
            return;
        }

        const savedTasks = JSON.parse(localStorage.getItem('azadipour_tasks')) || {};
        const fragment = document.createDocumentFragment(); // Optimize DOM updates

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
                            <span class="task-name" id="name-${taskId}">${t.task}</span>
                        </div>
                        <button class="edit-btn" onclick="editTask('${week}', '${day}', ${index})" aria-label="Edit Task">✎</button>
                    </div>
                `;
            });

            dayCard.innerHTML = `<h3>${day}</h3>${tasksHTML}`;
            fragment.appendChild(dayCard);
        }
        
        container.appendChild(fragment);

        // Attach Checkbox Event Listeners
        container.querySelectorAll('.task-checkbox').forEach(box => {
            box.addEventListener('change', (e) => {
                const id = e.target.getAttribute('data-id');
                const currentSaved = JSON.parse(localStorage.getItem('azadipour_tasks')) || {};
                currentSaved[id] = e.target.checked;
                localStorage.setItem('azadipour_tasks', JSON.stringify(currentSaved));
            });
        });
    }

    // Global function to edit tasks
    window.editTask = function(week, day, index) {
        const schedule = getSchedule();
        const currentTask = schedule[week][day][index].task;
        
        const newText = prompt(`Edit Task (${day} - Week ${week}):`, currentTask);
        
        if (newText !== null && newText.trim() !== "") {
            schedule[week][day][index].task = newText;
            localStorage.setItem('azadipour_schedule', JSON.stringify(schedule));
            renderSchedule(week); // Re-render current week
        }
    };

    // Initialize Week Selector
    if (document.getElementById('scheduleContainer')) {
        renderSchedule(currentWeek);
        document.querySelectorAll('.week-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.week-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                currentWeek = e.target.getAttribute('data-week');
                renderSchedule(currentWeek);
            });
        });
    }

    // --- 6. Wasted Time & Debt Logic ---
    const wastedForm = document.getElementById('wastedForm');
    const debtValueEl = document.getElementById('debtValue');
    const wastedListEl = document.getElementById('wastedList');

    function renderWastedTime() {
        if (!debtValueEl || !wastedListEl) return;

        const logs = JSON.parse(localStorage.getItem('azadipour_wasted_logs')) || [];
        
        // Calculate Total Debt (1 minute = $600,000,000)
        let totalDebt = 0;
        logs.forEach(log => { if (!log.compensated) totalDebt += (log.minutes * 600000000); });

        debtValueEl.innerText = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(totalDebt);
        
        wastedListEl.innerHTML = '';
        const fragment = document.createDocumentFragment();

        logs.slice().reverse().forEach((log, index) => {
            const realIndex = logs.length - 1 - index;
            const li = document.createElement('li');
            li.className = `log-item ${log.compensated ? 'compensated' : ''}`;
            li.innerHTML = `
                <div class="log-header">
                    <span class="log-time">${log.date} - ${log.minutes} Min.</span>
                    <span class="log-cost">-$${(log.minutes * 600000000).toLocaleString('de-DE')}</span>
                </div>
                <p><strong>Reason:</strong> ${log.reason}</p>
                <p><strong>Solution:</strong> ${log.solution}</p>
                ${!log.compensated ? `<button class="compensate-btn" onclick="compensate(${realIndex})">Compensate Now</button>` : `<span class="compensated-text">✓ Compensated</span>`}
            `;
            fragment.appendChild(li);
        });
        wastedListEl.appendChild(fragment);
    }

    window.compensate = function(index) {
        const logs = JSON.parse(localStorage.getItem('azadipour_wasted_logs')) || [];
        logs[index].compensated = true;
        localStorage.setItem('azadipour_wasted_logs', JSON.stringify(logs));
        renderWastedTime();
    };

    if (wastedForm) {
        wastedForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const minutes = parseInt(document.getElementById('wastedMinutes').value);
            const reason = document.getElementById('wastedReason').value;
            const solution = document.getElementById('wastedSolution').value;

            const newLog = {
                date: new Date().toLocaleDateString('de-DE'),
                minutes: minutes,
                reason: reason,
                solution: solution,
                compensated: false
            };

            const logs = JSON.parse(localStorage.getItem('azadipour_wasted_logs')) || [];
            logs.push(newLog);
            localStorage.setItem('azadipour_wasted_logs', JSON.stringify(logs));
            
            wastedForm.reset();
            renderWastedTime();
        });
        renderWastedTime();
    }
});
