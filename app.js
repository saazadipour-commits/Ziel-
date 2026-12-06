/* =========================================
   DR. SINA AZADIPOUR - CORE DASHBOARD LOGIC
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
    // --- 1. Intro Overlay Logic ---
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
        const format = (val) => new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
        timeValueEl.innerText = format(currentValue);
        wastedValueEl.innerText = format(wastedValue);
    }
    if (timeValueEl) { setInterval(updateTimeValue, 1000); updateTimeValue(); }

    // --- 3. Dynamic Date Calculation ---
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

    // --- 4. Schedule Data Generation ---
    const generateDaySchedule = (morningTasks, afternoonTasks) => {
        const routine = [];
        routine.push({ time: "05:30", task: "Aufstehen / Zimmer aufräumen", type: "routine" });
        routine.push({ time: "05:40", task: "Frühstück", type: "routine" });
        routine.push({ time: "05:50", task: "Sport (Morgenroutine)", type: "sport" });
        routine.push({ time: "06:00", task: "Der Wortschatz und Leiter", type: "study" });
        
        const morningTimes = ["07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00"];
        for(let i=0; i<7; i++) {
            let taskText = morningTasks[i] ? morningTasks[i] : "Fokus Arbeit / Lesen";
            let taskType = taskText.toLowerCase().match(/(deutsch|prüfung|buch|lesen|schreiben|sprechen|hören)/) ? "study" : "focus";
            routine.push({ time: morningTimes[i], task: taskText, type: taskType });
        }

        routine.push({ time: "13:10", task: "Musik (Entspannung)", type: "routine" });
        routine.push({ time: "13:20", task: "Sport (Aktivierung)", type: "sport" });

        const afternoonTimes = ["13:30", "14:00", "15:00", "16:00", "17:00"];
        for(let i=0; i<5; i++) {
            let taskText = afternoonTasks[i] ? afternoonTasks[i] : "Freie Zeit / Vertiefung";
            let taskType = taskText.toLowerCase().match(/(deutsch|prüfung|buch|lesen|schreiben|sprechen|hören)/) ? "study" : "focus";
            routine.push({ time: afternoonTimes[i], task: taskText, type: taskType });
        }

        routine.push({ time: "18:00", task: "Abendessen", type: "routine" });
        routine.push({ time: "18:10", task: "Musik", type: "routine" });
        routine.push({ time: "18:20", task: "Sport", type: "sport" });
        routine.push({ time: "18:30", task: "Arbeit an der Azadipour Company", type: "business" });
        routine.push({ time: "19:50", task: "Tägliche Performance-Analyse & Zeitmanagement", type: "routine" });
        routine.push({ time: "20:00", task: "Deutsch Review (Sprache intensivieren)", type: "study" });
        routine.push({ time: "22:00", task: "Feierabend / Schlafen", type: "routine" });

        return routine;
    };

    // --- 5. COMPLETE Schedule Data (Keep your full 12-week data here) ---
    // (For brevity, I am showing Week 1 & 2. Ensure your full data is pasted here)
    const defaultScheduleData = {
        "1": {
            "Samstag": generateDaySchedule(["Das Buch B2 Lektion 1", "Das Buch B2 Lektion 2", "Das Buch B2 Lektion 3", "Das Buch B2 Lektion 4", "Teil Lesen C1", "Gemüse und Obst", "Pause"], ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch (Schreiben)", "Entspannung"]),
            "Sonntag": generateDaySchedule(["Das Buch B2 Lektion 5", "Das Buch B2 Lektion 6", "Das Buch B2 Lektion 7", "Das Buch B2 Lektion 8", "Teil Hören C1", "Gemüse und Obst", "Pause"], ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch (Lesen)", "Entspannung"]),
            "Montag": generateDaySchedule(["Das Buch B2 Lektion 9", "Das Buch B2 Lektion 10", "Das Buch B2 Lektion 11", "Das Buch B2 Lektion 12", "Teil Schreiben C1", "Gemüse und Obst", "Pause"], ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch (Hören)", "Entspannung"]),
            "Dienstag": generateDaySchedule(["Das Buch B2 Lektion 1", "Das Buch B2 Lektion 2", "Das Buch B2 Lektion 3", "Das Buch B2 Lektion 4", "Teil Sprechen C1", "Gemüse und Obst", "Pause"], ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch (Sprechen)", "Entspannung"]),
            "Mittwoch": generateDaySchedule(["Das Buch B2 Lektion 5", "Das Buch B2 Lektion 6", "Das Buch B2 Lektion 7", "Das Buch B2 Lektion 8", "Teil Sprechen C1", "Gemüse und Obst", "Pause"], ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch (Grammatik)", "Entspannung"]),
            "Donnerstag": generateDaySchedule(["Das Buch B2 Lektion 9", "Das Buch B2 Lektion 10", "Das Buch B2 Lektion 11", "Das Buch B2 Lektion 12", "Teil Schreiben C1", "Gemüse und Obst", "Pause"], ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch (Wortschatz)", "Entspannung"]),
            "Freitag": generateDaySchedule(["Deutscher Film (C1 Vorbereitung)", "Deutscher Film", "Deutscher Film", "Forschen über Studienkollege", "Gemüse und Obst", "Überblick Buch mit Test R", "Pause"], ["Sport", "Deutscher Film", "Deutsch Review", "Wochenplanung", "Entspannung"])
        }
        // ... (Please paste weeks 2-12 from your previous file here)
    };

    // --- 6. CHART.JS LUXURY SETUP ---
    let charts = {};
    const chartConfigBase = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { 
            legend: { labels: { color: '#fff', font: { family: 'Montserrat' } } },
            tooltip: { backgroundColor: 'rgba(0,0,0,0.8)', titleColor: '#d4af37', bodyColor: '#fff', borderColor: '#d4af37', borderWidth: 1 }
        },
        scales: { 
            y: { ticks: { color: '#888' }, grid: { color: 'rgba(255,255,255,0.05)' } }, 
            x: { ticks: { color: '#888' }, grid: { color: 'rgba(255,255,255,0.05)' } } 
        } 
    };

    function initCharts() {
        const dailyCanvas = document.getElementById('dailyChart');
        const weeklyCanvas = document.getElementById('weeklyChart');
        const monthlyCanvas = document.getElementById('monthlyChart');
        const yearlyCanvas = document.getElementById('yearlyChart');

        if(dailyCanvas) {
            charts.daily = new Chart(dailyCanvas.getContext('2d'), {
                type: 'bar',
                data: { labels: ['Samstag', 'Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag'], datasets: [{ label: 'Aufgaben Status', data: [0,0,0,0,0,0,0], backgroundColor: ['#00ff00', '#ff4444', '#ffffff'], borderRadius: 6, barThickness: 30 }] },
                options: { ...chartConfigBase, scales: { ...chartConfigBase.scales, y: { ...chartConfigBase.scales.y, beginAtZero: true, stacked: true }, x: { ...chartConfigBase.scales.x, stacked: true } } }
            });
        }

        if(weeklyCanvas) {
            const ctx = weeklyCanvas.getContext('2d');
            const gradient = ctx.createLinearGradient(0, 0, 0, 400);
            gradient.addColorStop(0, 'rgba(212, 175, 55, 0.5)');
            gradient.addColorStop(1, 'rgba(212, 175, 55, 0.0)');
            charts.weekly = new Chart(ctx, {
                type: 'line',
                data: { labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8', 'W9', 'W10', 'W11', 'W12'], datasets: [{ label: 'Produktivität (%)', data: Array(12).fill(0), borderColor: '#d4af37', backgroundColor: gradient, borderWidth: 3, pointBackgroundColor: '#000', pointBorderColor: '#d4af37', pointBorderWidth: 2, pointRadius: 5, fill: true, tension: 0.4 }] },
                options: { ...chartConfigBase, scales: { ...chartConfigBase.scales, y: { ...chartConfigBase.scales.y, min: 0, max: 100 } } }
            });
        }

        if(monthlyCanvas) {
            charts.monthly = new Chart(monthlyCanvas.getContext('2d'), {
                type: 'doughnut',
                data: { labels: ['Study', 'Business', 'Sport', 'Routine'], datasets: [{ data: [0,0,0,0], backgroundColor: ['#d4af37', '#ffffff', '#888888', '#333333'], borderWidth: 0, hoverOffset: 10 }] },
                options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: '#fff', padding: 20 } } }, cutout: '75%' }
            });
        }

        if(yearlyCanvas) {
            charts.yearly = new Chart(yearlyCanvas.getContext('2d'), {
                type: 'bar',
                data: { labels: ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'], datasets: [{ label: 'Monatliche Erfolge', data: Array(12).fill(0), backgroundColor: 'rgba(212, 175, 55, 0.8)', borderRadius: 4 }] },
                options: chartConfigBase
            });
        }
    }
    initCharts();

    // --- 7. MASTER SYNC FUNCTION (Charts + Calendar + Ring) ---
    function updateAllSystems() {
        const scheduleData = getSchedule();
        const savedTasks = JSON.parse(localStorage.getItem('azadipour_tasks')) || {};
        
        let totalCompleted = 0;
        let totalFailed = 0;
        let totalTasks = 0;
        
        let weeklyProd = Array(12).fill(0).map(() => ({ completed: 0, total: 0 }));
        let monthlyData = { study: 0, business: 0, sport: 0, routine: 0 };
        let yearlyData = Array(12).fill(0);

        // Iterate through all 12 weeks to calculate stats
        Object.keys(scheduleData).forEach((weekKey, weekIndex) => {
            const week = scheduleData[weekKey];
            Object.keys(week).forEach(day => {
                week[day].forEach((task, idx) => {
                    const taskId = `w${weekKey}-${day}-${idx}`;
                    const state = savedTasks[taskId]; // 0 = pending, 1 = done, 2 = failed
                    
                    totalTasks++;
                    
                    if (state === 1 || state === true) {
                        totalCompleted++;
                        weeklyProd[weekIndex].completed++;
                        
                        // Aggregate for Monthly/Yearly (Simplified logic: 4 weeks per month)
                        const monthIndex = Math.floor(weekIndex / 4.33); 
                        if(monthIndex < 12) yearlyData[monthIndex]++;

                        if (task.type === 'study') monthlyData.study++;
                        else if (task.type === 'business') monthlyData.business++;
                        else if (task.type === 'sport') monthlyData.sport++;
                        else monthlyData.routine++;

                    } else if (state === 2) {
                        totalFailed++;
                    }
                    weeklyProd[weekIndex].total++;
                });
            });
        });

        // 1. Update Daily Chart (Current Week View: Done vs Failed vs Pending)
        if (charts.daily) {
            const currentWeekData = scheduleData["1"] || scheduleData[Object.keys(scheduleData)[0]];
            let dailyDone = Array(7).fill(0);
            let dailyFailed = Array(7).fill(0);
            let dailyPending = Array(7).fill(0);
            const days = ['Samstag', 'Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag'];

            days.forEach((day, dayIdx) => {
                if(currentWeekData && currentWeekData[day]) {
                    currentWeekData[day].forEach((task, idx) => {
                        const taskId = `w1-${day}-${idx}`;
                        const state = savedTasks[taskId];
                        if (state === 1 || state === true) dailyDone[dayIdx]++;
                        else if (state === 2) dailyFailed[dayIdx]++;
                        else dailyPending[dayIdx]++;
                    });
                }
            });

            charts.daily.data.datasets = [
                { label: 'Erledigt', data: dailyDone, backgroundColor: '#00ff00', borderRadius: 4 },
                { label: 'Nicht erledigt', data: dailyFailed, backgroundColor: '#ff4444', borderRadius: 4 },
                { label: 'Ausstehend', data: dailyPending, backgroundColor: '#333333', borderRadius: 4 }
            ];
            charts.daily.update();
        }

        // 2. Update Weekly Chart (Productivity %)
        if (charts.weekly) {
            const prodPercentages = weeklyProd.map(w => w.total === 0 ? 0 : Math.round((w.completed / w.total) * 100));
            charts.weekly.data.datasets[0].data = prodPercentages;
            charts.weekly.update();
        }

        // 3. Update Monthly Chart (Doughnut breakdown)
        if (charts.monthly) {
            charts.monthly.data.datasets[0].data = [monthlyData.study, monthlyData.business, monthlyData.sport, monthlyData.routine];
            charts.monthly.update();
        }

        // 4. Update Yearly Chart
        if (charts.yearly) {
            charts.yearly.data.datasets[0].data = yearlyData;
            charts.yearly.update();
        }

        // 5. Update Calendar Ring & Backgrounds
        if (typeof updateCalendarProgress === 'function') {
            updateCalendarProgress();
        }
    }


    // --- 8. Schedule Rendering Logic ---
    let currentWeek = "1";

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
        updateAllSystems(); // Sync charts on render
    }

    window.toggleTaskState = function(week, day, index, element) {
        let currentState = parseInt(element.getAttribute('data-state'));
        let newState = (currentState + 1) % 3; 
        element.setAttribute('data-state', newState);
        
        const taskId = `w${week}-${day}-${index}`;
        const currentSaved = JSON.parse(localStorage.getItem('azadipour_tasks')) || {};
        currentSaved[taskId] = newState;
        localStorage.setItem('azadipour_tasks', JSON.stringify(currentSaved));
        
        updateAllSystems(); // INSTANT SYNC WITH EVERYTHING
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


    // --- 9. CALENDAR LOGIC ---
    const calendarEl = document.getElementById('calendar');
    let calendarInstance = null;

    const getDefaultEvents = () => [
        { id: 'whx-2026', title: 'WHX Dubai 2026', start: '2026-02-09', end: '2026-02-13', color: '#d4af37', extendedProps: { type: 'static' } },
        { id: 'whx-2027', title: 'WHX Dubai 2027', start: '2027-01-25', end: '2027-01-29', color: '#d4af37', extendedProps: { type: 'static' } },
        { id: 'charite-sose', title: 'Charité: Frist SoSe', start: '2026-01-15', color: '#d4af37', extendedProps: { type: 'static' } },
        { id: 'charite-wise', title: 'Charité: Frist WiSe', start: '2026-07-15', color: '#d4af37', extendedProps: { type: 'static' } }
    ];

    function getCustomEvents() {
        const saved = localStorage.getItem('azadipour_calendar_events');
        return saved ? JSON.parse(saved) : [];
    }

    function updateCalendarProgress() {
        const scheduleData = getSchedule();
        const savedTasks = JSON.parse(localStorage.getItem('azadipour_tasks')) || {};
        const weekDates = getWeekDates(); 
        const todayStr = new Date().toISOString().split('T')[0];
        const dayDateMap = { "Samstag": weekDates[0], "Sonntag": weekDates[1], "Montag": weekDates[2], "Dienstag": weekDates[3], "Mittwoch": weekDates[4], "Donnerstag": weekDates[5], "Freitag": weekDates[6] };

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
                        const state = savedTasks[taskId];
                        if (state === 1 || state === true) {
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
            ring.style.strokeDashoffset = circumference - (percentage / 100) * circumference;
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
                        id: `progress-${date}`, start: date, title: `${Math.round(percentage)}% gelernt`, display: 'background',
                        color: percentage === 100 ? 'rgba(212, 175, 55, 0.15)' : 'rgba(212, 175, 55, 0.05)', extendedProps: { type: 'progress' }
                    });
                }
            });
        }
    }

    if (calendarEl) {
        calendarInstance = new FullCalendar.Calendar(calendarEl, {
            initialView: 'dayGridMonth', locale: 'de', headerToolbar: { left: 'prev,next today', center: 'title', right: 'dayGridMonth,timeGridWeek' },
            buttonText: { today: 'Heute', month: 'Monat', week: 'Woche' }, height: 'auto', aspectRatio: 1.5, editable: false, selectable: true,
            events: [...getDefaultEvents(), ...getCustomEvents()],
            dateClick: function(info) { openModal(info.dateStr); },
            eventClick: function(info) { if (info.event.id.startsWith('custom-')) openModal(null, info.event); },
            eventDidMount: function(info) {
                if (info.event.extendedProps.type !== 'progress') {
                    info.el.style.backgroundColor = 'rgba(15, 15, 15, 0.9)';
                    info.el.style.color = info.event.extendedProps.type === 'static' ? '#d4af37' : '#ffffff';
                    info.el.style.border = info.event.extendedProps.type === 'static' ? '1px solid #d4af37' : '1px solid rgba(255,255,255,0.3)';
                    info.el.style.fontWeight = '600'; info.el.style.fontSize = '0.75rem'; info.el.style.borderRadius = '8px'; info.el.style.backdropFilter = 'blur(5px)';
                }
            }
        });
        calendarInstance.render();
        setTimeout(updateCalendarProgress, 500);
    }

    // --- Modal Logic ---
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
                if (index > -1) customEvents[index] = { ...customEvents[index], title, start: date, color: colorMap[category], category };
            } else {
                customEvents.push({ id: 'custom-' + Date.now(), title, start: date, color: colorMap[category], category, allDay: true });
            }
            localStorage.setItem('azadipour_calendar_events', JSON.stringify(customEvents));
            modal.style.display = 'none';
            if (calendarInstance) {
                calendarInstance.removeAllEvents();
                calendarInstance.addEventSource([...getDefaultEvents(), ...customEvents]);
                setTimeout(updateCalendarProgress, 100);
            }
        });
    }

    // Trigger sync on dashboard load
    if(document.getElementById('dailyChart')) {
        setTimeout(updateAllSystems, 500);
    }
});
