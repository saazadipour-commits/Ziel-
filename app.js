/* =========================================
   DR. SINA AZADIPOUR - CORE DASHBOARD LOGIC
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
    // --- 1. Intro Overlay Logic (10 Seconds) ---
    const introOverlay = document.getElementById('intro-overlay');
    if (introOverlay) {
        setTimeout(() => {
            introOverlay.style.opacity = '0';
            introOverlay.style.visibility = 'hidden';
            setTimeout(() => introOverlay.remove(), 2000);
        }, 10000);
    }

    // --- 2. Real-Time Time Value Calculation ---
    const SECONDS_PER_DAY = 86400;
    const VALUE_PER_SECOND = 10000000; // $10,000,000 per second
    
    const timeValueEl = document.getElementById('timeValue');
    const wastedValueEl = document.getElementById('wastedValue');

    function updateTimeValue() {
        if (!timeValueEl || !wastedValueEl) return;

        const now = new Date();
        const secondsPassed = (now.getHours() * 3600) + (now.getMinutes() * 60) + now.getSeconds();
        const secondsRemaining = SECONDS_PER_DAY - secondsPassed;

        const currentValue = secondsRemaining * VALUE_PER_SECOND;
        const wastedSeconds = Math.floor(secondsPassed * 0.2);
        const wastedValue = wastedSeconds * VALUE_PER_SECOND;

        const formatCurrency = (val) => new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
        
        timeValueEl.innerText = formatCurrency(currentValue);
        wastedValueEl.innerText = formatCurrency(wastedValue);
    }

    if (timeValueEl) {
        setInterval(updateTimeValue, 1000);
        updateTimeValue();
    }

    // --- 3. Dynamic Date Calculation (Week starts on Saturday) ---
    function getWeekDates() {
        const today = new Date();
        const dayOfWeek = today.getDay(); // 0 = Sunday, 6 = Saturday
        const distanceToSaturday = (dayOfWeek + 1) % 7; 
        
        const lastSaturday = new Date(today);
        lastSaturday.setDate(today.getDate() - distanceToSaturday);

        const dates = [];
        for (let i = 0; i < 7; i++) {
            const d = new Date(lastSaturday);
            d.setDate(lastSaturday.getDate() + i);
            // Format for data-date attribute: YYYY-MM-DD
            dates.push(d.toISOString().split('T')[0]); 
        }
        return dates;
    }

    // --- 4. Schedule Data & Generation ---
    const generateDaySchedule = (morningTasks, afternoonTasks) => {
        const routine = [];
        routine.push({ time: "05:30", task: "Aufstehen / Zimmer aufräumen", type: "routine" });
        routine.push({ time: "05:40", task: "Frühstück", type: "routine" });
        routine.push({ time: "05:50", task: "Sport (Morgenroutine)", type: "sport" });
        routine.push({ time: "06:00", task: "Der Wortschatz und Leiter", type: "study" });
        
        const morningTimes = ["07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00"];
        for(let i=0; i<7; i++) {
            let taskText = morningTasks[i] ? morningTasks[i] : "Fokus Arbeit / Lesen";
            let taskType = taskText.toLowerCase().includes("deutsch") || taskText.toLowerCase().includes("prüfung") || taskText.toLowerCase().includes("buch") ? "study" : "focus";
            routine.push({ time: morningTimes[i], task: taskText, type: taskType });
        }

        routine.push({ time: "13:10", task: "Musik (Entspannung)", type: "routine" });
        routine.push({ time: "13:20", task: "Sport (Aktivierung)", type: "sport" });

        const afternoonTimes = ["13:30", "14:00", "15:00", "16:00", "17:00"];
        for(let i=0; i<5; i++) {
            let taskText = afternoonTasks[i] ? afternoonTasks[i] : "Freie Zeit / Vertiefung";
            let taskType = taskText.toLowerCase().includes("deutsch") || taskText.toLowerCase().includes("prüfung") || taskText.toLowerCase().includes("buch") ? "study" : "focus";
            routine.push({ time: afternoonTimes[i], task: taskText, type: taskType });
        }

        routine.push({ time: "18:00", task: "Abendessen", type: "routine" });
        routine.push({ time: "18:10", task: "Musik", type: "routine" });
        routine.push({ time: "18:20", task: "Sport", type: "sport" });
        routine.push({ time: "18:30", task: "Arbeit an der Azadipour Company", type: "business" });
        routine.push({ time: "20:00", task: "Deutsch Review (Sprache intensivieren)", type: "study" });
        routine.push({ time: "22:00", task: "Feierabend / Schlafen", type: "routine" });

        return routine;
    };

    const defaultScheduleData = {
        "1": {
            "Samstag": generateDaySchedule(["Das Buch B2 Lektion 1", "Das Buch B2 Lektion 2", "Das Buch B2 Lektion 3", "Das Buch B2 Lektion 4", "Teil Lesen C1", "Gemüse und Obst", "Pause"], ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch (Schreiben)", "Entspannung"]),
            "Sonntag": generateDaySchedule(["Das Buch B2 Lektion 5", "Das Buch B2 Lektion 6", "Das Buch B2 Lektion 7", "Das Buch B2 Lektion 8", "Teil Hören C1", "Gemüse und Obst", "Pause"], ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch (Lesen)", "Entspannung"]),
            "Montag": generateDaySchedule(["Das Buch B2 Lektion 9", "Das Buch B2 Lektion 10", "Das Buch B2 Lektion 11", "Das Buch B2 Lektion 12", "Teil Schreiben C1", "Gemüse und Obst", "Pause"], ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch (Hören)", "Entspannung"]),
            "Dienstag": generateDaySchedule(["Das Buch B2 Lektion 1", "Das Buch B2 Lektion 2", "Das Buch B2 Lektion 3", "Das Buch B2 Lektion 4", "Teil Sprechen C1", "Gemüse und Obst", "Pause"], ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch (Sprechen)", "Entspannung"]),
            "Mittwoch": generateDaySchedule(["Das Buch B2 Lektion 5", "Das Buch B2 Lektion 6", "Das Buch B2 Lektion 7", "Das Buch B2 Lektion 8", "Teil Sprechen C1", "Gemüse und Obst", "Pause"], ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch (Grammatik)", "Entspannung"]),
            "Donnerstag": generateDaySchedule(["Das Buch B2 Lektion 9", "Das Buch B2 Lektion 10", "Das Buch B2 Lektion 11", "Das Buch B2 Lektion 12", "Teil Schreiben C1", "Gemüse und Obst", "Pause"], ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch (Wortschatz)", "Entspannung"]),
            "Freitag": generateDaySchedule(["Deutscher Film (C1 Vorbereitung)", "Deutscher Film", "Deutscher Film", "Forschen über Studienkollege", "Gemüse und Obst", "Überblick Buch mit Test R", "Pause"], ["Sport", "Deutscher Film", "Deutsch Review", "Wochenplanung", "Entspannung"])
        },
        "2": {
            "Samstag": generateDaySchedule(["Das Buch C1 Lektion 1", "Das Buch C1 Lektion 1", "Das Buch C1 Lektion 1", "Teil Lesen C1", "Teil Lesen C1", "Gemüse und Obst", "Pause"], ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch (Schreiben)", "Entspannung"]),
            "Sonntag": generateDaySchedule(["Das Buch C1 Lektion 1", "Das Buch C1 Lektion 1", "Das Buch C1 Lektion 1", "Teil Hören C1", "Teil Hören C1", "Gemüse und Obst", "Pause"], ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch (Lesen)", "Entspannung"]),
            "Montag": generateDaySchedule(["Das Buch C1 Lektion 1", "Das Buch C1 Lektion 1", "Das Buch C1 Lektion 1", "Teil Schreiben C1", "Teil Schreiben C1", "Gemüse und Obst", "Pause"], ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch (Hören)", "Entspannung"]),
            "Dienstag": generateDaySchedule(["Das Buch C1 Lektion 1", "Das Buch C1 Lektion 1", "Das Buch C1 Lektion 1", "Teil Sprechen C1", "Teil Sprechen C1", "Gemüse und Obst", "Pause"], ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch (Sprechen)", "Entspannung"]),
            "Mittwoch": generateDaySchedule(["Buch Uni Sicher", "Buch Uni Sicher", "Buch Uni Sicher", "Buch Uni Sicher", "Teil Sprechen C1", "Gemüse und Obst", "Pause"], ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch (Grammatik)", "Entspannung"]),
            "Donnerstag": generateDaySchedule(["Buch Uni Sicher", "Buch Uni Sicher", "Buch Uni Sicher", "Buch Uni Sicher", "Teil Schreiben C1", "Gemüse und Obst", "Pause"], ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch (Wortschatz)", "Entspannung"]),
            "Freitag": generateDaySchedule(["Deutscher Film", "Deutscher Film", "Forschen über Studienkollege", "Forschen über Studienkollege", "Gemüse und Obst", "Überblick Buch mit Test R", "Pause"], ["Sport", "Deutscher Film", "Deutsch Review", "Wochenplanung", "Entspannung"])
        },
        // ... (Woche 3 bis 12 sind identisch aufgebaut und wurden aus Platzgründen hier gekürzt. 
        // Bitte kopieren Sie die vollständigen Daten aus der vorherigen Antwort hier hinein.)
    };

    // --- 5. Chart.js Initialization (Dashboard) ---
    let dailyChartInstance = null;
    let weeklyChartInstance = null;

    const dailyChartCanvas = document.getElementById('dailyChart');
    const weeklyChartCanvas = document.getElementById('weeklyChart');

    if (dailyChartCanvas && weeklyChartCanvas) {
        dailyChartInstance = new Chart(dailyChartCanvas.getContext('2d'), {
            type: 'bar',
            data: {
                labels: ['Samstag', 'Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag'],
                datasets: [{ label: 'Anzahl der Aufgaben', data: [0,0,0,0,0,0,0], backgroundColor: '#ffffff', borderRadius: 8, barThickness: 40 }]
            },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#fff' } } }, scales: { y: { ticks: { color: '#888' }, grid: { color: 'rgba(255,255,255,0.05)' } }, x: { ticks: { color: '#888' }, grid: { display: false } } } }
        });

        const ctxWeekly = weeklyChartCanvas.getContext('2d');
        const gradient = ctxWeekly.createLinearGradient(0, 0, 0, 400);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 0.4)');
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0.0)');

        weeklyChartInstance = new Chart(ctxWeekly, {
            type: 'line',
            data: {
                labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8', 'W9', 'W10', 'W11', 'W12'],
                datasets: [{ label: 'Produktivität (%)', data: [70, 75, 82, 85, 88, 90, 92, 94, 95, 96, 98, 100], borderColor: '#ffffff', backgroundColor: gradient, borderWidth: 3, pointBackgroundColor: '#000', pointBorderColor: '#fff', pointBorderWidth: 2, pointRadius: 4, fill: true, tension: 0.4 }]
            },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#fff' } } }, scales: { y: { ticks: { color: '#888' }, grid: { color: 'rgba(255,255,255,0.05)' } }, x: { ticks: { color: '#888' }, grid: { color: 'rgba(255,255,255,0.05)' } } } }
        });
    }

    // --- 6. Schedule Rendering Logic (Wochenplan) ---
    let currentWeek = "1";

    function getSchedule() {
        const saved = localStorage.getItem('azadipour_schedule');
        return saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(defaultScheduleData));
    }

    function updateDailyChart(weekData) {
        if (!dailyChartInstance || !weekData) return;
        const days = ['Samstag', 'Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag'];
        const taskCounts = days.map(day => weekData[day] ? weekData[day].length : 0);
        
        dailyChartInstance.data.datasets[0].data = taskCounts;
        dailyChartInstance.update();
    }

    function renderSchedule(week) {
        const container = document.getElementById('scheduleContainer');
        if (!container) return;
        
        container.innerHTML = '';
        const schedule = getSchedule();
        const weekData = schedule[week];
        
        updateDailyChart(weekData);

        if (!weekData) {
            container.innerHTML = `<p style="text-align:center; width:100%; grid-column: 1/-1; color:#888;">Keine Daten für Woche ${week} verfügbar.</p>`;
            return;
        }

        const savedTasks = JSON.parse(localStorage.getItem('azadipour_tasks')) || {};
        const fragment = document.createDocumentFragment();
        const weekDates = getWeekDates();

        const dayDateMap = {
            "Samstag": weekDates[0], "Sonntag": weekDates[1], "Montag": weekDates[2],
            "Dienstag": weekDates[3], "Mittwoch": weekDates[4], "Donnerstag": weekDates[5], "Freitag": weekDates[6]
        };

        for (const [day, tasks] of Object.entries(weekData)) {
            const dayCard = document.createElement('div');
            dayCard.className = 'day-card';
            
            let tasksHTML = '';
            tasks.forEach((t, index) => {
                const taskId = `w${week}-${day}-${index}`;
                const isChecked = savedTasks[taskId] ? 'checked' : '';
                const taskDate = dayDateMap[day]; // YYYY-MM-DD for data attribute
                
                tasksHTML += `
                    <div class="task-item">
                        <input type="checkbox" class="task-checkbox" data-id="${taskId}" data-date="${taskDate}" data-type="${t.type || 'focus'}" ${isChecked}>
                        <div class="task-content">
                            <span class="task-time" onclick="editTime('${week}', '${day}', ${index})" style="cursor: pointer; border-bottom: 1px dotted #888;">${t.time}</span>
                            <span class="task-name" id="name-${taskId}" onclick="editTask('${week}', '${day}', ${index})" style="cursor: pointer;">${t.task}</span>
                        </div>
                        <button class="edit-btn" onclick="editTask('${week}', '${day}', ${index})" aria-label="Aufgabe bearbeiten">✎</button>
                    </div>
                `;
            });

            dayCard.innerHTML = `
                <h3>${day} <span style="font-size: 0.8rem; color: #888; display: block; margin-top: 5px;">${dayDateMap[day]}</span></h3>
                ${tasksHTML}
            `;
            fragment.appendChild(dayCard);
        }
        
        container.appendChild(fragment);

        // Listener for checkboxes to trigger progress calculation and calendar update
        container.querySelectorAll('.task-checkbox').forEach(box => {
            box.addEventListener('change', (e) => {
                const id = e.target.getAttribute('data-id');
                const currentSaved = JSON.parse(localStorage.getItem('azadipour_tasks')) || {};
                currentSaved[id] = e.target.checked;
                localStorage.setItem('azadipour_tasks', JSON.stringify(currentSaved));
                
                // *** TRIGGER: Update Calendar Progress ***
                updateCalendarProgress();
            });
        });
    }

    // Edit Task Text
    window.editTask = function(week, day, index) {
        const schedule = getSchedule();
        const currentTask = schedule[week][day][index].task;
        const newText = prompt(`Aufgabe bearbeiten (${day} - Woche ${week}):`, currentTask);
        
        if (newText !== null && newText.trim() !== "") {
            schedule[week][day][index].task = newText;
            localStorage.setItem('azadipour_schedule', JSON.stringify(schedule));
            renderSchedule(week);
        }
    };

    // Edit Task Time
    window.editTime = function(week, day, index) {
        const schedule = getSchedule();
        const currentTime = schedule[week][day][index].time;
        const newTime = prompt(`Zeit bearbeiten (${day} - Woche ${week}):`, currentTime);
        
        if (newTime !== null && newTime.trim() !== "") {
            schedule[week][day][index].time = newTime;
            localStorage.setItem('azadipour_schedule', JSON.stringify(schedule));
            renderSchedule(week);
        }
    };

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

    // --- 7. Wasted Time & Debt Logic ---
    const wastedForm = document.getElementById('wastedForm');
    const debtValueEl = document.getElementById('debtValue');
    const wastedListEl = document.getElementById('wastedList');

    function renderWastedTime() {
        if (!debtValueEl || !wastedListEl) return;

        const logs = JSON.parse(localStorage.getItem('azadipour_wasted_logs')) || [];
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
                <p><strong>Ursache:</strong> ${log.reason}</p>
                <p><strong>Lösung:</strong> ${log.solution}</p>
                ${!log.compensated ? `<button class="compensate-btn" onclick="compensate(${realIndex})">Jetzt ausgleichen</button>` : `<span class="compensated-text">✓ Ausgeglichen</span>`}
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

    // =========================================
    // --- 8. CALENDAR LOGIC (FullCalendar) ---
    // =========================================
    const calendarEl = document.getElementById('calendar');
    let calendarInstance = null;

    // Default external events (WHX, Charité)
    const getDefaultEvents = () => {
        return [
            { id: 'whx-2026', title: 'WHX Dubai 2026', start: '2026-02-09', end: '2026-02-13', color: '#d4af37', description: 'World Health Expo (DEC, Expo City)' },
            { id: 'whx-2027', title: 'WHX Dubai 2027', start: '2027-01-25', end: '2027-01-29', color: '#d4af37', description: 'World Health Expo (DEC, Expo City)' },
            { id: 'charite-sose', title: 'Charité: Bewerbungsfrist SoSe', start: '2026-01-15', color: '#d4af37', description: 'Medizin/Zahnmedizin (International)' },
            { id: 'charite-wise', title: 'Charité: Bewerbungsfrist WiSe', start: '2026-07-15', color: '#d4af37', description: 'Medizin/Zahnmedizin (International)' },
            { id: 'charite-wise-27', title: 'Charité: Bewerbungsfrist WiSe 2027', start: '2027-07-15', color: '#d4af37', description: 'Medizin/Zahnmedizin (International)' }
        ];
    };

    function getCustomEvents() {
        const saved = localStorage.getItem('azadipour_calendar_events');
        return saved ? JSON.parse(saved) : [];
    }

    function saveCustomEvents(events) {
        localStorage.setItem('azadipour_calendar_events', JSON.stringify(events));
    }

    // *** CORE FEATURE: Calculate Learning Progress per Day ***
    function updateCalendarProgress() {
        if (!calendarInstance) return;

        // 1. Remove existing progress events
        calendarInstance.getEvents().forEach(event => {
            if (event.extendedProps && event.extendedProps.type === 'progress') {
                event.remove();
            }
        });

        const scheduleData = getSchedule();
        const savedTasks = JSON.parse(localStorage.getItem('azadipour_tasks')) || {};
        
        // 2. Aggregate study tasks per date (across all weeks)
        const studyData = {}; // { 'YYYY-MM-DD': { total: 0, completed: 0 } }

        // Helper to map day names to dates for the *current* week view
        // NOTE: For a full historical view, we would need to map every week to its actual dates.
        // Since the schedule data is generic, we map it to the *current* week for demonstration.
        // For a persistent history, tasks should store their actual date when checked.
        const weekDates = getWeekDates(); 
        const dayDateMap = {
            "Samstag": weekDates[0], "Sonntag": weekDates[1], "Montag": weekDates[2],
            "Dienstag": weekDates[3], "Mittwoch": weekDates[4], "Donnerstag": weekDates[5], "Freitag": weekDates[6]
        };

        Object.keys(scheduleData).forEach(weekKey => {
            const week = scheduleData[weekKey];
            Object.keys(week).forEach(day => {
                // Map the day to a date (using the current week's dates for demonstration)
                const dateStr = dayDateMap[day]; 
                if (!dateStr) return;

                if (!studyData[dateStr]) studyData[dateStr] = { total: 0, completed: 0 };

                week[day].forEach((task, idx) => {
                    // Filter for study-related tasks only
                    if (task.type === 'study') {
                        studyData[dateStr].total++;
                        const taskId = `w${weekKey}-${day}-${idx}`;
                        if (savedTasks[taskId]) {
                            studyData[dateStr].completed++;
                        }
                    }
                });
            });
        });

        // 3. Add progress bars as background events
        Object.keys(studyData).forEach(date => {
            const data = studyData[date];
            if (data.total === 0) return;

            const percentage = (data.completed / data.total) * 100;
            // Only show if at least one task is done to highlight it
            if (percentage > 0) {
                calendarInstance.addEvent({
                    id: `progress-${date}`,
                    start: date,
                    title: `${Math.round(percentage)}% gelernt`,
                    display: 'background',
                    color: percentage === 100 ? 'rgba(0, 255, 0, 0.3)' : 'rgba(0, 255, 0, 0.1)', // Green hue for progress
                    extendedProps: { type: 'progress' }
                });
            }
        });
    }

    if (calendarEl) {
        // Initialize FullCalendar
        calendarInstance = new FullCalendar.Calendar(calendarEl, {
            initialView: 'dayGridMonth',
            locale: 'de',
            headerToolbar: {
                left: 'prev,next today',
                center: 'title',
                right: 'dayGridMonth,timeGridWeek'
            },
            buttonText: {
                today: 'Heute',
                month: 'Monat',
                week: 'Woche'
            },
            themeSystem: 'standard', // We override with custom CSS
            height: 'auto',
            aspectRatio: 1.5,
            editable: false,
            selectable: true,
            events: [...getDefaultEvents(), ...getCustomEvents()],
            dateClick: function(info) {
                openModal(info.dateStr);
            },
            eventClick: function(info) {
                // Allow editing custom events only
                if (info.event.id.startsWith('custom-')) {
                    openModal(null, info.event);
                }
            },
            eventDidMount: function(info) {
                // Apply luxury styling to events
                if (info.event.extendedProps.type !== 'progress') {
                    info.el.style.backgroundColor = '#000';
                    info.el.style.color = '#d4af37'; // Gold text
                    info.el.style.border = '1px solid #d4af37';
                    info.el.style.fontWeight = '600';
                    info.el.style.padding = '2px 5px';
                    info.el.style.borderRadius = '4px';
                }
            }
        });

        calendarInstance.render();
        
        // Initial calculation of progress
        setTimeout(updateCalendarProgress, 500);
    }

    // --- Modal Logic for adding/editing events ---
    const modal = document.getElementById('eventModal');
    const closeModalBtn = document.querySelector('.close-modal');
    const eventForm = document.getElementById('eventForm');
    
    function openModal(dateStr, event = null) {
        if (!modal) return;
        modal.style.display = 'flex';

        if (event) {
            // Edit mode
            document.getElementById('modalTitle').innerText = 'Ereignis bearbeiten';
            document.getElementById('eventId').value = event.id;
            document.getElementById('eventTitle').value = event.title;
            document.getElementById('eventDate').value = event.startStr;
            document.getElementById('eventCategory').value = event.extendedProps.category || 'personal';
        } else {
            // Add mode
            document.getElementById('modalTitle').innerText = 'Neues Ereignis hinzufügen';
            document.getElementById('eventId').value = '';
            document.getElementById('eventTitle').value = '';
            document.getElementById('eventDate').value = dateStr || '';
            document.getElementById('eventCategory').value = 'personal';
        }
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    if (eventForm) {
        eventForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const id = document.getElementById('eventId').value;
            const title = document.getElementById('eventTitle').value;
            const date = document.getElementById('eventDate').value;
            const category = document.getElementById('eventCategory').value;

            let customEvents = getCustomEvents();
            const colorMap = {
                'whx': '#d4af37', 'charite': '#d4af37', 'business': '#ffffff', 'personal': '#ffffff'
            };

            if (id) {
                // Update existing
                const index = customEvents.findIndex(ev => ev.id === id);
                if (index > -1) {
                    customEvents[index] = { ...customEvents[index], title, start: date, color: colorMap[category] || '#ffffff', category };
                }
            } else {
                // Add new
                const newEvent = {
                    id: 'custom-' + Date.now(),
                    title,
                    start: date,
                    color: colorMap[category] || '#ffffff',
                    category,
                    allDay: true
                };
                customEvents.push(newEvent);
            }

            saveCustomEvents(customEvents);
            modal.style.display = 'none';

            // Refresh Calendar
            if (calendarInstance) {
                calendarInstance.removeAllEvents();
                calendarInstance.addEventSource([...getDefaultEvents(), ...customEvents]);
                // Re-apply progress
                setTimeout(updateCalendarProgress, 100);
            }
        });
    }

});
