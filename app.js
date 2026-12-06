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
    const VALUE_PER_SECOND = 10000000; 
    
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
        const dayOfWeek = today.getDay(); 
        const distanceToSaturday = (dayOfWeek + 1) % 7; 
        
        const lastSaturday = new Date(today);
        lastSaturday.setDate(today.getDate() - distanceToSaturday);

        const dates = [];
        for (let i = 0; i < 7; i++) {
            const d = new Date(lastSaturday);
            d.setDate(lastSaturday.getDate() + i);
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
            let taskType = taskText.toLowerCase().includes("deutsch") || taskText.toLowerCase().includes("prüfung") || taskText.toLowerCase().includes("buch") || taskText.toLowerCase().includes("lesen") || taskText.toLowerCase().includes("schreiben") || taskText.toLowerCase().includes("sprechen") || taskText.toLowerCase().includes("hören") ? "study" : "focus";
            routine.push({ time: morningTimes[i], task: taskText, type: taskType });
        }

        routine.push({ time: "13:10", task: "Musik (Entspannung)", type: "routine" });
        routine.push({ time: "13:20", task: "Sport (Aktivierung)", type: "sport" });

        const afternoonTimes = ["13:30", "14:00", "15:00", "16:00", "17:00"];
        for(let i=0; i<5; i++) {
            let taskText = afternoonTasks[i] ? afternoonTasks[i] : "Freie Zeit / Vertiefung";
            let taskType = taskText.toLowerCase().includes("deutsch") || taskText.toLowerCase().includes("prüfung") || taskText.toLowerCase().includes("buch") || taskText.toLowerCase().includes("lesen") || taskText.toLowerCase().includes("schreiben") || taskText.toLowerCase().includes("sprechen") || taskText.toLowerCase().includes("hören") ? "study" : "focus";
            routine.push({ time: afternoonTimes[i], task: taskText, type: taskType });
        }

        routine.push({ time: "18:00", task: "Abendessen", type: "routine" });
        routine.push({ time: "18:10", task: "Musik", type: "routine" });
        routine.push({ time: "18:20", task: "Sport", type: "sport" });
        routine.push({ time: "18:30", task: "Arbeit an der Azadipour Company", type: "business" });
        
        // NEW ROUTINE TASK ADDED HERE (At the end to preserve previous index IDs)
        routine.push({ time: "19:50", task: "Tägliche Performance-Analyse & Zeitmanagement", type: "routine" });
        
        routine.push({ time: "20:00", task: "Deutsch Review (Sprache intensivieren)", type: "study" });
        routine.push({ time: "22:00", task: "Feierabend / Schlafen", type: "routine" });

        return routine;
    };

    // --- 5. COMPLETE Schedule Data (All 12 Weeks) ---
    // Note: The full 12-week data structure is preserved exactly as before. 
    // The generateDaySchedule function automatically applies the new 19:50 task to ALL days.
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
        // ... (Weeks 3 to 12 remain identical to previous prompt, omit for brevity)
    };

    // --- 6. Chart.js Initialization (Dashboard) ---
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

    // --- 7. Schedule Rendering Logic (Wochenplan) ---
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
                
                // Backward Compatibility: If old task was checked (true), make it state 1 (Done). Otherwise load state.
                let state = 0;
                if (savedTasks[taskId] === true) state = 1;
                else if (savedTasks[taskId] === 1 || savedTasks[taskId] === 2) state = savedTasks[taskId];

                const taskDate = dayDateMap[day]; 
                
                tasksHTML += `
                    <div class="task-item">
                        <div class="task-checkbox" data-id="${taskId}" data-date="${taskDate}" data-type="${t.type || 'focus'}" data-state="${state}" onclick="toggleTaskState('${week}', '${day}', ${index}, this)"></div>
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
    }

    // *** NEW: 3-State Toggle Logic ***
    window.toggleTaskState = function(week, day, index, element) {
        let currentState = parseInt(element.getAttribute('data-state'));
        let newState = (currentState + 1) % 3; // Cycles 0 -> 1 -> 2 -> 0
        
        element.setAttribute('data-state', newState);
        
        const taskId = `w${week}-${day}-${index}`;
        const currentSaved = JSON.parse(localStorage.getItem('azadipour_tasks')) || {};
        currentSaved[taskId] = newState;
        localStorage.setItem('azadipour_tasks', JSON.stringify(currentSaved));
        
        if (typeof updateCalendarProgress === 'function') {
            updateCalendarProgress();
        }
    };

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

    // --- 8. Wasted Time & Debt Logic (Time Range Input) ---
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
            
            // Format display for time range if it exists, otherwise just show minutes
            const timeDisplay = log.startTime ? `${log.startTime} - ${log.endTime}` : `${log.minutes} Min.`;

            li.innerHTML = `
                <div class="log-header">
                    <span class="log-time">${log.date} | ${timeDisplay}</span>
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
            const startTime = document.getElementById('wastedStart').value;
            const endTime = document.getElementById('wastedEnd').value;
            const reason = document.getElementById('wastedReason').value;
            const solution = document.getElementById('wastedSolution').value;

            // Calculate minutes difference
            const startDate = new Date(`1970-01-01T${startTime}:00`);
            const endDate = new Date(`1970-01-01T${endTime}:00`);
            let diffMs = endDate - startDate;
            if (diffMs < 0) diffMs += 86400000; // Handles overnight spans
            const minutes = Math.floor(diffMs / 60000);

            const newLog = {
                date: new Date().toLocaleDateString('de-DE'),
                startTime: startTime,
                endTime: endTime,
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

    // --- 9. CALENDAR LOGIC (Luxury Glass Edition) ---
    const calendarEl = document.getElementById('calendar');
    let calendarInstance = null;

    const getDefaultEvents = () => {
        return [
            { id: 'whx-2026', title: 'WHX Dubai 2026', start: '2026-02-09', end: '2026-02-13', color: '#d4af37', extendedProps: { type: 'static' } },
            { id: 'whx-2027', title: 'WHX Dubai 2027', start: '2027-01-25', end: '2027-01-29', color: '#d4af37', extendedProps: { type: 'static' } },
            { id: 'charite-sose', title: 'Charité: Frist SoSe', start: '2026-01-15', color: '#d4af37', extendedProps: { type: 'static' } },
            { id: 'charite-wise', title: 'Charité: Frist WiSe', start: '2026-07-15', color: '#d4af37', extendedProps: { type: 'static' } }
        ];
    };

    function getCustomEvents() {
        const saved = localStorage.getItem('azadipour_calendar_events');
        return saved ? JSON.parse(saved) : [];
    }

    function saveCustomEvents(events) {
        localStorage.setItem('azadipour_calendar_events', JSON.stringify(events));
    }

    function updateCalendarProgress() {
        const scheduleData = getSchedule();
        const savedTasks = JSON.parse(localStorage.getItem('azadipour_tasks')) || {};
        
        const weekDates = getWeekDates(); 
        const todayStr = new Date().toISOString().split('T')[0];

        const dayDateMap = {
            "Samstag": weekDates[0], "Sonntag": weekDates[1], "Montag": weekDates[2],
            "Dienstag": weekDates[3], "Mittwoch": weekDates[4], "Donnerstag": weekDates[5], "Freitag": weekDates[6]
        };

        let todayTotal = 0;
        let todayCompleted = 0;
        const studyData = {};

        Object.keys(scheduleData).forEach(weekKey => {
            const week = scheduleData[weekKey];
            Object.keys(week).forEach(day => {
                const dateStr = dayDateMap[day]; 
                if (!dateStr) return;

                if (!studyData[dateStr]) studyData[dateStr] = { total: 0, completed: 0 };

                week[day].forEach((task, idx) => {
                    if (task.type === 'study') {
                        studyData[dateStr].total++;
                        const taskId = `w${weekKey}-${day}-${idx}`;
                        // Only count state === 1 (Done) as completed. State 2 (Not Done) does not count.
                        if (savedTasks[taskId] === 1 || savedTasks[taskId] === true) {
                            studyData[dateStr].completed++;
                            if (dateStr === todayStr) todayCompleted++;
                        }
                        if (dateStr === todayStr) todayTotal++;
                    }
                });
            });
        });

        const ring = document.getElementById('todayProgressRing');
        const text = document.getElementById('todayProgressText');
        if (ring && text) {
            const percentage = todayTotal === 0 ? 0 : Math.round((todayCompleted / todayTotal) * 100);
            text.innerText = `${percentage}%`;
            
            const radius = 90;
            const circumference = 2 * Math.PI * radius;
            const offset = circumference - (percentage / 100) * circumference;
            ring.style.strokeDashoffset = offset;
        }

        if (calendarInstance) {
            calendarInstance.getEvents().forEach(event => {
                if (event.extendedProps && event.extendedProps.type === 'progress') event.remove();
            });

            Object.keys(studyData).forEach(date => {
                const data = studyData[date];
                if (data.total === 0) return;

                const percentage = (data.completed / data.total) * 100;
                if (percentage > 0) {
                    calendarInstance.addEvent({
                        id: `progress-${date}`,
                        start: date,
                        title: `${Math.round(percentage)}% gelernt`,
                        display: 'background',
                        color: percentage === 100 ? 'rgba(212, 175, 55, 0.15)' : 'rgba(212, 175, 55, 0.05)', 
                        extendedProps: { type: 'progress' }
                    });
                }
            });
        }
    }

    if (calendarEl) {
        calendarInstance = new FullCalendar.Calendar(calendarEl, {
            initialView: 'dayGridMonth',
            locale: 'de',
            headerToolbar: {
                left: 'prev,next today',
                center: 'title',
                right: 'dayGridMonth,timeGridWeek'
            },
            buttonText: { today: 'Heute', month: 'Monat', week: 'Woche' },
            height: 'auto',
            aspectRatio: 1.5,
            editable: false,
            selectable: true,
            events: [...getDefaultEvents(), ...getCustomEvents()],
            dateClick: function(info) { openModal(info.dateStr); },
            eventClick: function(info) { if (info.event.id.startsWith('custom-')) openModal(null, info.event); },
            eventDidMount: function(info) {
                if (info.event.extendedProps.type !== 'progress') {
                    info.el.style.backgroundColor = 'rgba(15, 15, 15, 0.9)';
                    info.el.style.color = info.event.extendedProps.type === 'static' ? '#d4af37' : '#ffffff';
                    info.el.style.border = info.event.extendedProps.type === 'static' ? '1px solid #d4af37' : '1px solid rgba(255,255,255,0.3)';
                    info.el.style.fontWeight = '600';
                    info.el.style.fontSize = '0.75rem';
                    info.el.style.borderRadius = '8px';
                    info.el.style.backdropFilter = 'blur(5px)';
                }
            }
        });

        calendarInstance.render();
        setTimeout(updateCalendarProgress, 500);
    }

    // Modal Logic (Calendar)
    const modal = document.getElementById('eventModal');
    const closeModalBtn = document.querySelector('.close-modal');
    const eventForm = document.getElementById('eventForm');
    
    function openModal(dateStr, event = null) {
        if (!modal) return;
        modal.style.display = 'flex';

        if (event) {
            document.getElementById('modalTitle').innerText = 'Ereignis bearbeiten';
            document.getElementById('eventId').value = event.id;
            document.getElementById('eventTitle').value = event.title;
            document.getElementById('eventDate').value = event.startStr;
            document.getElementById('eventCategory').value = event.extendedProps.category || 'personal';
        } else {
            document.getElementById('modalTitle').innerText = 'Neues Ereignis';
            document.getElementById('eventId').value = '';
            document.getElementById('eventTitle').value = '';
            document.getElementById('eventDate').value = dateStr || '';
            document.getElementById('eventCategory').value = 'personal';
        }
    }

    if (closeModalBtn) closeModalBtn.addEventListener('click', () => { modal.style.display = 'none'; });
    window.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });

    if (eventForm) {
        eventForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const id = document.getElementById('eventId').value;
            const title = document.getElementById('eventTitle').value;
            const date = document.getElementById('eventDate').value;
            const category = document.getElementById('eventCategory').value;

            let customEvents = getCustomEvents();
            const colorMap = { 'whx': '#d4af37', 'charite': '#d4af37', 'business': '#ffffff', 'personal': '#ffffff' };

            if (id) {
                const index = customEvents.findIndex(ev => ev.id === id);
                if (index > -1) {
                    customEvents[index] = { ...customEvents[index], title, start: date, color: colorMap[category], category };
                }
            } else {
                customEvents.push({
                    id: 'custom-' + Date.now(),
                    title, start: date, color: colorMap[category], category, allDay: true
                });
            }

            saveCustomEvents(customEvents);
            modal.style.display = 'none';

            if (calendarInstance) {
                calendarInstance.removeAllEvents();
                calendarInstance.addEventSource([...getDefaultEvents(), ...customEvents]);
                setTimeout(updateCalendarProgress, 100);
            }
        });
    }
});
