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
            dates.push(d.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' }));
        }
        return dates;
    }

    // Helper function to generate the standard daily routine structure
    // This ensures consistency across all days and weeks
    const generateDaySchedule = (morningTasks, afternoonTasks) => {
        const routine = [];
        // Morning Routine
        routine.push({ time: "05:30", task: "Aufstehen / Zimmer aufräumen" });
        routine.push({ time: "05:40", task: "Frühstück" });
        routine.push({ time: "05:50", task: "Sport (Morgenroutine)" });
        routine.push({ time: "06:00", task: "Der Wortschatz und Leiter" });
        
        // Insert specific morning tasks (07:00 - 13:00)
        morningTasks.forEach((t, i) => {
            const hour = 7 + i;
            routine.push({ time: `${hour.toString().padStart(2, '0')}:00`, task: t });
        });

        // Lunch & Reset Routine
        routine.push({ time: "13:00", task: "Mittagessen" });
        routine.push({ time: "13:10", task: "Musik (Entspannung)" });
        routine.push({ time: "13:20", task: "Sport (Aktivierung)" });

        // Insert specific afternoon tasks (13:30 - 18:00)
        let currentHour = 13;
        let currentMin = 30;
        afternoonTasks.forEach((t) => {
            routine.push({ time: `${currentHour.toString().padStart(2, '0')}:${currentMin.toString().padStart(2, '0')}`, task: t });
            // Increment time by 1 hour for each task (approximate)
            currentHour += 1;
            if(currentHour > 18) currentHour = 18; // Cap at 18:00
        });

        // Evening Routine
        routine.push({ time: "18:00", task: "Abendessen" });
        routine.push({ time: "18:10", task: "Musik" });
        routine.push({ time: "18:20", task: "Sport" });
        routine.push({ time: "18:30", task: "Arbeit an der Azadipour Company" });
        routine.push({ time: "20:00", task: "Deutsch Review (Sprache intensivieren)" });
        routine.push({ time: "22:00", task: "Feierabend / Schlafen" });

        return routine;
    };

    // --- 4. COMPLETE Schedule Data (All 12 Weeks) ---
    // Mapped to the new 05:30 - 22:00 schedule
    const defaultScheduleData = {
        "1": {
            "Samstag": generateDaySchedule(
                ["Das Buch B2 Lektion 1", "Das Buch B2 Lektion 2", "Das Buch B2 Lektion 3", "Das Buch B2 Lektion 4", "Teil Lesen C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch (Schreiben)"]
            ),
            "Sonntag": generateDaySchedule(
                ["Das Buch B2 Lektion 5", "Das Buch B2 Lektion 6", "Das Buch B2 Lektion 7", "Das Buch B2 Lektion 8", "Teil Hören C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch (Lesen)"]
            ),
            "Montag": generateDaySchedule(
                ["Das Buch B2 Lektion 9", "Das Buch B2 Lektion 10", "Das Buch B2 Lektion 11", "Das Buch B2 Lektion 12", "Teil Schreiben C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch (Hören)"]
            ),
            "Dienstag": generateDaySchedule(
                ["Das Buch B2 Lektion 1", "Das Buch B2 Lektion 2", "Das Buch B2 Lektion 3", "Das Buch B2 Lektion 4", "Teil Sprechen C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch (Sprechen)"]
            ),
            "Mittwoch": generateDaySchedule(
                ["Das Buch B2 Lektion 5", "Das Buch B2 Lektion 6", "Das Buch B2 Lektion 7", "Das Buch B2 Lektion 8", "Teil Sprechen C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch (Grammatik)"]
            ),
            "Donnerstag": generateDaySchedule(
                ["Das Buch B2 Lektion 9", "Das Buch B2 Lektion 10", "Das Buch B2 Lektion 11", "Das Buch B2 Lektion 12", "Teil Schreiben C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch (Wortschatz)"]
            ),
            "Freitag": generateDaySchedule(
                ["Deutscher Film (C1 Vorbereitung)", "Deutscher Film", "Deutscher Film", "Forschen über Studienkollege", "Gemüse und Obst", "Überblick Buch mit Test R"],
                ["Sport", "Deutscher Film", "Deutsch Review", "Wochenplanung"]
            )
        },
        "2": {
            "Samstag": generateDaySchedule(
                ["Das Buch C1 Lektion 1", "Das Buch C1 Lektion 1", "Das Buch C1 Lektion 1", "Teil Lesen C1", "Teil Lesen C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch"]
            ),
            "Sonntag": generateDaySchedule(
                ["Das Buch C1 Lektion 1", "Das Buch C1 Lektion 1", "Das Buch C1 Lektion 1", "Teil Hören C1", "Teil Hören C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch"]
            ),
            "Montag": generateDaySchedule(
                ["Das Buch C1 Lektion 1", "Das Buch C1 Lektion 1", "Das Buch C1 Lektion 1", "Teil Schreiben C1", "Teil Schreiben C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch"]
            ),
            "Dienstag": generateDaySchedule(
                ["Das Buch C1 Lektion 1", "Das Buch C1 Lektion 1", "Das Buch C1 Lektion 1", "Teil Sprechen C1", "Teil Sprechen C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch"]
            ),
            "Mittwoch": generateDaySchedule(
                ["Buch Uni Sicher", "Buch Uni Sicher", "Buch Uni Sicher", "Buch Uni Sicher", "Teil Sprechen C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch"]
            ),
            "Donnerstag": generateDaySchedule(
                ["Buch Uni Sicher", "Buch Uni Sicher", "Buch Uni Sicher", "Buch Uni Sicher", "Teil Schreiben C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch"]
            ),
            "Freitag": generateDaySchedule(
                ["Deutscher Film", "Deutscher Film", "Forschen über Studienkollege", "Forschen über Studienkollege", "Gemüse und Obst", "Überblick Buch mit Test R"],
                ["Sport", "Deutscher Film", "Deutsch Review", "Wochenplanung"]
            )
        },
        "3": {
            "Samstag": generateDaySchedule(
                ["Buch Uni Sicher", "Buch Uni Sicher", "Buch Uni Sicher", "Teil Lesen C1", "Teil Lesen C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch"]
            ),
            "Sonntag": generateDaySchedule(
                ["Buch Uni Sicher", "Buch Uni Sicher", "Buch Uni Sicher", "Teil Hören C1", "Teil Hören C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch"]
            ),
            "Montag": generateDaySchedule(
                ["Buch Uni Sicher", "Buch Uni Sicher", "Buch Uni Sicher", "Teil Schreiben C1", "Teil Schreiben C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch"]
            ),
            "Dienstag": generateDaySchedule(
                ["Buch Uni Sicher", "Buch Uni Sicher", "Buch Uni Sicher", "Teil Sprechen C1", "Teil Sprechen C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch"]
            ),
            "Mittwoch": generateDaySchedule(
                ["Buch Uni Sicher", "Buch Uni Sicher", "Buch Uni Sicher", "Buch Uni Sicher", "Teil Sprechen C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch"]
            ),
            "Donnerstag": generateDaySchedule(
                ["Buch Uni Sicher", "Buch Uni Sicher", "Buch Uni Sicher", "Buch Uni Sicher", "Teil Schreiben C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Überblick Buch mit Test R", "Deutsch"]
            ),
            "Freitag": generateDaySchedule(
                ["Deutsche Filme", "Deutsche Filme", "Forschen über Studienkollege", "Forschen über Studienkollege", "Gemüse und Obst", "Überblick Buch mit Test R"],
                ["Sport", "Deutsche Filme", "Deutsch Review", "Wochenplanung"]
            )
        },
        "4": {
            "Samstag": generateDaySchedule(
                ["Wortschatz C1 Bammoz", "Zeitung Medizin lesen", "Prüfung Zertifikat C1 (Lesen)", "Prüfung Zertifikat C1 (Hören)", "Prüfung Zertifikat C1 (Schreiben)", "Gemüse und Obst"],
                ["Musik", "Sport", "Prüfung Zertifikat C1 (Sprechen)", "Überblick Buch mit Test R"]
            ),
            "Sonntag": generateDaySchedule(
                ["Vorbereitung Prüfung Mathematik FSP", "Vorbereitung Prüfung Chemie FSP", "Vorbereitung Prüfung Biologie FSP", "Vorbereitung Prüfung Physik FSP", "Teil Hören C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Sprechen Übungen", "Überblick Buch mit Test R"]
            ),
            "Montag": generateDaySchedule(
                ["Planen Schreiben und Business Plan", "E-Mail Firma Medikament", "Prüfung Zertifikat C1 (Lesen)", "Prüfung Zertifikat C1 (Hören)", "Applay Studienkollege", "Gemüse und Obst"],
                ["Musik", "Sport", "Prüfung Zertifikat C1 (Schreiben)", "Überblick Buch mit Test R"]
            ),
            "Dienstag": generateDaySchedule(
                ["Vorbereitung Prüfung Mathematik FSP", "Vorbereitung Prüfung Physik FSP", "Vorbereitung Prüfung Chemie FSP", "Vorbereitung Prüfung Biologie FSP", "Teil Sprechen C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Applay Studienkollege", "Überblick Buch mit Test R"]
            ),
            "Mittwoch": generateDaySchedule(
                ["Es geht um Zukunft mit GPT sprechen", "Es geht um Zukunft mit GPT sprechen", "Prüfung Zertifikat C1 (Lesen)", "Prüfung Zertifikat C1 (Hören)", "Sprechen Übungen", "Gemüse und Obst"],
                ["Musik", "Sport", "Prüfung Zertifikat C1 (Schreiben)", "Überblick Buch mit Test R"]
            ),
            "Donnerstag": generateDaySchedule(
                ["Vorbereitung Prüfung Mathematik FSP", "Vorbereitung Prüfung Physik FSP", "Vorbereitung Prüfung Chemie FSP", "Vorbereitung Prüfung Biologie FSP", "Teil Hören C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Applay Studienkollege", "Überblick Buch mit Test R"]
            ),
            "Freitag": generateDaySchedule(
                ["Deutsche Film / Vorbereitung C1 Prüfung", "Deutsche Film", "Forschen über Medikament", "Forschen über Medikament", "Gemüse und Obst", "Deutsche Film"],
                ["Sport", "Business Plan Review", "Überblick Buch mit Test R", "Wochenplanung"]
            )
        },
        "5": {
            "Samstag": generateDaySchedule(
                ["Wortschatz C1 Bammoz", "Zeitung Medizin lesen", "Prüfung Zertifikat C1 (Lesen)", "Prüfung Zertifikat C1 (Hören)", "Sprechen Übungen", "Gemüse und Obst"],
                ["Musik", "Sport", "Prüfung Zertifikat C1 (Schreiben)", "Überblick Buch mit Test R"]
            ),
            "Sonntag": generateDaySchedule(
                ["Vorbereitung Prüfung Mathematik FSP", "Vorbereitung Prüfung Chemie FSP", "Vorbereitung Prüfung Biologie FSP", "Vorbereitung Prüfung Physik FSP", "Teil Hören C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Sprechen Übungen", "Überblick Buch mit Test R"]
            ),
            "Montag": generateDaySchedule(
                ["Planen Schreiben und Business Plan", "E-Mail Firma Medikament", "Prüfung Zertifikat C1 (Lesen)", "Prüfung Zertifikat C1 (Hören)", "Applay Studienkollege", "Gemüse und Obst"],
                ["Musik", "Sport", "Prüfung Zertifikat C1 (Schreiben)", "Überblick Buch mit Test R"]
            ),
            "Dienstag": generateDaySchedule(
                ["Vorbereitung Prüfung Mathematik FSP", "Vorbereitung Prüfung Physik FSP", "Vorbereitung Prüfung Chemie FSP", "Vorbereitung Prüfung Biologie FSP", "Teil Sprechen C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Applay Studienkollege", "Überblick Buch mit Test R"]
            ),
            "Mittwoch": generateDaySchedule(
                ["Zeitung über Bobatik Herzchirurg", "Zeitung über Bobatik Herzchirurg", "Die Prüfung Zertifikat Lesen C1", "Die Prüfung Zertifikat Hören C1", "Die Prüfung Zertifikat Sprechen C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Prüfung Zertifikat C1 (Schreiben)", "Überblick Buch mit Test R"]
            ),
            "Donnerstag": generateDaySchedule(
                ["Der Business Plan und Firma kontrollieren", "Teil Sprechen C1", "Teil Sprechen C1", "Gemüse und Obst", "Deutsch", "Deutsch"],
                ["Musik", "Sport", "Business Update", "Überblick Buch mit Test R"]
            ),
            "Freitag": generateDaySchedule(
                ["Business Plan und Artikel Schreiben", "Business Plan und Artikel Schreiben", "Forschen über Studienkollege", "Forschen über Studienkollege", "Gemüse und Obst", "Deutsche Film"],
                ["Sport", "Deutsche Film", "Überblick Buch mit Test R", "Wochenplanung"]
            )
        },
        "6": {
            "Samstag": generateDaySchedule(
                ["Wortschatz C1 Bammoz", "Zeitungslesen", "Prüfung Zertifikat C1 (Lesen)", "Prüfung Zertifikat C1 (Hören)", "Prüfung Zertifikat C1 (Schreiben)", "Gemüse und Obst"],
                ["Musik", "Sport", "Prüfung Zertifikat C1 (Sprechen)", "Überblick Buch mit Test R FSP"]
            ),
            "Sonntag": generateDaySchedule(
                ["Vorbereitung Prüfung Mathematik FSP", "Vorbereitung Prüfung Chemie FSP", "Vorbereitung Prüfung Biologie FSP", "Vorbereitung Prüfung Physik FSP", "Teil Hören C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Sprechen Übungen", "Überblick Buch mit Test R"]
            ),
            "Montag": generateDaySchedule(
                ["Plan schreiben und Artikel schreiben (C1)", "Plan schreiben und Artikel schreiben", "Prüfung Zertifikat C1 (Lesen)", "Prüfung Zertifikat C1 (Hören)", "Prüfung Zertifikat C1 (Schreiben)", "Gemüse und Obst"],
                ["Musik", "Sport", "Prüfung Zertifikat C1 (Sprechen)", "Überblick Buch mit Test R"]
            ),
            "Dienstag": generateDaySchedule(
                ["Vorbereitung Prüfung Mathematik FSP", "Vorbereitung Prüfung Chemie FSP", "Vorbereitung Prüfung Biologie FSP", "Vorbereitung Prüfung Physik FSP", "Teil Sprechen C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Deutsch Review", "Überblick Buch mit Test R"]
            ),
            "Mittwoch": generateDaySchedule(
                ["Mit GPT sprechen (Teil Sprechen C1)", "Mit GPT sprechen", "Mit GPT sprechen", "Prüfung Zertifikat C1 (Lesen)", "Prüfung Zertifikat C1 (Hören)", "Gemüse und Obst"],
                ["Musik", "Sport", "Prüfung Zertifikat C1 (Schreiben)", "Überblick Buch mit Test R"]
            ),
            "Donnerstag": generateDaySchedule(
                ["Vorbereitung Prüfung Mathematik FSP", "Vorbereitung Prüfung Chemie FSP", "Vorbereitung Prüfung Biologie FSP", "Vorbereitung Prüfung Physik FSP", "Teil Hören C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Deutsch Review", "Überblick Buch mit Test R"]
            ),
            "Freitag": generateDaySchedule(
                ["Während des Hörens Podcast schreiben", "Während des Hörens Podcast schreiben", "Prüfung Zertifikat C1", "Prüfung Zertifikat C1", "Gemüse und Obst", "Deutscher Film"],
                ["Musik", "Sport", "Überblick Buch mit Test R", "Wochenplanung"]
            )
        },
        "7": {
            "Samstag": generateDaySchedule(
                ["Podcast oder Musik hören (Teil Hören C1)", "Podcast oder Musik hören", "Prüfung Zertifikat C1 (Lesen)", "Prüfung Zertifikat C1 (Hören)", "Prüfung Zertifikat C1 (Schreiben)", "Gemüse und Obst"],
                ["Musik", "Sport", "Prüfung Zertifikat C1 (Sprechen)", "Überblick Buch mit Test R"]
            ),
            "Sonntag": generateDaySchedule(
                ["Vorbereitung Prüfung Mathematik FSP", "Vorbereitung Prüfung Chemie FSP", "Vorbereitung Prüfung Biologie FSP", "Vorbereitung Prüfung Physik FSP", "Sprechen mit GPT (C1)", "Gemüse und Obst"],
                ["Musik", "Sport", "Sprechen mit GPT", "Überblick Buch mit Test R"]
            ),
            "Montag": generateDaySchedule(
                ["Podcast oder Musik hören und mitschreiben", "Podcast oder Musik hören", "Prüfung Zertifikat C1", "Prüfung Zertifikat C1", "Prüfung Zertifikat C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Deutsch Review", "Überblick Buch mit Test R"]
            ),
            "Dienstag": generateDaySchedule(
                ["Vorbereitung Prüfung Mathematik FSP", "Vorbereitung Prüfung Chemie FSP", "Vorbereitung Prüfung Biologie FSP", "Vorbereitung Prüfung Physik FSP", "Sprechen mit GPT", "Gemüse und Obst"],
                ["Musik", "Sport", "Deutsch Review", "Überblick Buch mit Test R"]
            ),
            "Mittwoch": generateDaySchedule(
                ["Mit GPT sprechen (Teil Sprechen C1)", "Mit GPT sprechen", "Mit GPT sprechen", "Prüfung Zertifikat C1 (Lesen)", "Prüfung Zertifikat C1 (Hören)", "Gemüse und Obst"],
                ["Musik", "Sport", "Prüfung Zertifikat C1 (Schreiben)", "Überblick Buch mit Test R"]
            ),
            "Donnerstag": generateDaySchedule(
                ["Vorbereitung Prüfung Mathematik FSP", "Vorbereitung Prüfung Chemie FSP", "Vorbereitung Prüfung Biologie FSP", "Vorbereitung Prüfung Physik FSP", "Sprechen mit GPT", "Gemüse und Obst"],
                ["Musik", "Sport", "Deutsch Review", "Überblick Buch mit Test R"]
            ),
            "Freitag": generateDaySchedule(
                ["Deutscher Film / Vorbereitung C1 Prüfung", "Deutscher Film", "Forschen über Medikamente", "Forschen über Medikamente", "Gemüse und Obst", "Deutscher Film"],
                ["Musik", "Sport", "Überblick Buch mit Test R", "Wochenplanung"]
            )
        },
        "8": {
            "Samstag": generateDaySchedule(
                ["Podcast hören und mitschreiben (C1)", "Podcast hören", "Prüfung Zertifikat C1 (Lesen)", "Prüfung Zertifikat C1 (Hören)", "Prüfung Zertifikat C1 (Schreiben)", "Gemüse und Obst"],
                ["Musik", "Sport", "Prüfung Zertifikat C1 (Sprechen)", "Überblick Buch mit Test R"]
            ),
            "Sonntag": generateDaySchedule(
                ["Vorbereitung Prüfung Mathematik FSP", "Vorbereitung Prüfung Chemie FSP", "Vorbereitung Prüfung Biologie FSP", "Vorbereitung Prüfung Physik FSP", "Sprechen mit GPT (C1)", "Gemüse und Obst"],
                ["Musik", "Sport", "Sprechen mit GPT", "Überblick Buch mit Test R"]
            ),
            "Montag": generateDaySchedule(
                ["Artikel über robotischen Herzchirurgie schreiben", "Artikel schreiben", "Prüfung Zertifikat C1 (Lesen)", "Prüfung Zertifikat C1 (Hören)", "Prüfung Zertifikat C1 (Schreiben)", "Gemüse und Obst"],
                ["Musik", "Sport", "Prüfung Zertifikat C1 (Sprechen)", "Überblick Buch mit Test R"]
            ),
            "Dienstag": generateDaySchedule(
                ["Vorbereitung Prüfung Mathematik FSP", "Vorbereitung Prüfung Chemie FSP", "Vorbereitung Prüfung Biologie FSP", "Vorbereitung Prüfung Physik FSP", "Zeitung über Medizin lesen", "Gemüse und Obst"],
                ["Musik", "Sport", "Deutsch Review", "Überblick Buch mit Test R"]
            ),
            "Mittwoch": generateDaySchedule(
                ["Mit GPT sprechen (Teil Sprechen C1)", "Mit GPT sprechen", "Mit GPT sprechen", "Prüfung Zertifikat C1 (Lesen)", "Prüfung Zertifikat C1 (Hören)", "Gemüse und Obst"],
                ["Musik", "Sport", "Prüfung Zertifikat C1 (Schreiben)", "Überblick Buch mit Test R"]
            ),
            "Donnerstag": generateDaySchedule(
                ["Vorbereitung Prüfung Mathematik FSP", "Vorbereitung Prüfung Chemie FSP", "Vorbereitung Prüfung Biologie FSP", "Vorbereitung Prüfung Physik FSP", "Während des Hörens Podcast schreiben", "Gemüse und Obst"],
                ["Musik", "Sport", "Deutsch Review", "Überblick Buch mit Test R"]
            ),
            "Freitag": generateDaySchedule(
                ["Artikel über robotischen Herzchirurgie", "Artikel schreiben", "Prüfung Zertifikat C1", "Prüfung Zertifikat C1", "Deutscher Film", "Gemüse und Obst"],
                ["Musik", "Sport", "Überblick Buch mit Test R", "Wochenplanung"]
            )
        },
        "9": {
            "Samstag": generateDaySchedule(
                ["Zeitung und Artikel lesen (Teil Lesen C1)", "Zeitung und Artikel lesen", "Prüfung Zertifikat C1 (Lesen)", "Prüfung Zertifikat C1 (Hören)", "Prüfung Zertifikat C1 (Schreiben)", "Gemüse und Obst"],
                ["Musik", "Sport", "Prüfung Zertifikat C1 (Sprechen)", "Überblick Buch mit Test R"]
            ),
            "Sonntag": generateDaySchedule(
                ["Vorbereitung Prüfung Mathematik FSP", "Vorbereitung Prüfung Chemie FSP", "Vorbereitung Prüfung Biologie FSP", "Vorbereitung Prüfung Physik FSP", "Während des Hörens mitschreiben", "Gemüse und Obst"],
                ["Musik", "Sport", "Deutsch Review", "Überblick Buch mit Test R"]
            ),
            "Montag": generateDaySchedule(
                ["Mit GPT sprechen und Gespräch schauen (C1)", "Mit GPT sprechen", "Mit GPT sprechen", "Prüfung Zertifikat C1", "Prüfung Zertifikat C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Deutsch Review", "Überblick Buch mit Test R"]
            ),
            "Dienstag": generateDaySchedule(
                ["Vorbereitung Prüfung Mathematik FSP", "Vorbereitung Prüfung Chemie FSP", "Vorbereitung Prüfung Biologie FSP", "Vorbereitung Prüfung Physik FSP", "Artikel über robotische Herzchirurgie", "Gemüse und Obst"],
                ["Musik", "Sport", "Deutsch Review", "Überblick Buch mit Test R"]
            ),
            "Mittwoch": generateDaySchedule(
                ["Mit GPT sprechen (Teil Sprechen C1)", "Mit GPT sprechen", "Mit GPT sprechen", "Prüfung Zertifikat C1 (Lesen)", "Prüfung Zertifikat C1 (Hören)", "Gemüse und Obst"],
                ["Musik", "Sport", "Prüfung Zertifikat C1 (Schreiben)", "Überblick Buch mit Test R"]
            ),
            "Donnerstag": generateDaySchedule(
                ["Vorbereitung Prüfung Mathematik FSP", "Vorbereitung Prüfung Chemie FSP", "Vorbereitung Prüfung Biologie FSP", "Vorbereitung Prüfung Physik FSP", "Mit GPT sprechen und Gespräch schauen", "Gemüse und Obst"],
                ["Musik", "Sport", "Deutsch Review", "Überblick Buch mit Test R"]
            ),
            "Freitag": generateDaySchedule(
                ["Deutscher Film / Vorbereitung C1 Prüfung", "Deutscher Film", "Prüfung Zertifikat C1", "Prüfung Zertifikat C1", "Prüfung Zertifikat C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Überblick Buch mit Test R", "Wochenplanung"]
            )
        },
        "10": {
            "Samstag": generateDaySchedule(
                ["Zeitung und Artikeln lesen (Teil Lesen C1)", "Zeitung und Artikeln lesen", "Prüfung Zertifikat C1 (Lesen)", "Prüfung Zertifikat C1 (Hören)", "Prüfung Zertifikat C1 (Schreiben)", "Gemüse und Obst"],
                ["Musik", "Sport", "Prüfung Zertifikat C1 (Sprechen)", "Überblick Buch mit Test R"]
            ),
            "Sonntag": generateDaySchedule(
                ["Während des Hörens schreiben (C1)", "Während des Hörens schreiben", "Prüfung Zertifikat C1", "Prüfung Zertifikat C1", "Prüfung Zertifikat C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Deutsch Review", "Überblick Buch mit Test R"]
            ),
            "Montag": generateDaySchedule(
                ["Business plan und Artikel schreiben (C1)", "Business plan und Artikel schreiben", "Prüfung Zertifikat C1", "Prüfung Zertifikat C1", "Prüfung Zertifikat C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Deutsch Review", "Überblick Buch mit Test R"]
            ),
            "Dienstag": generateDaySchedule(
                ["Mit GPT sprechen und Gespräch schauen (C1)", "Mit GPT sprechen", "Mit GPT sprechen", "Prüfung Zertifikat C1", "Prüfung Zertifikat C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Deutsch Review", "Überblick Buch mit Test R"]
            ),
            "Mittwoch": generateDaySchedule(
                ["Mit GPT sprechen und Gespräch schauen", "Mit GPT sprechen", "Mit GPT sprechen", "Prüfung Zertifikat C1", "Prüfung Zertifikat C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Deutsch Review", "Überblick Buch mit Test R"]
            ),
            "Donnerstag": generateDaySchedule(
                ["Während des Hörens schreiben (C1)", "Während des Hörens schreiben", "Prüfung Zertifikat C1", "Prüfung Zertifikat C1", "Prüfung Zertifikat C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Deutsch Review", "Überblick Buch mit Test R"]
            ),
            "Freitag": generateDaySchedule(
                ["Zeitung und Artikeln lesen (Teil Lesen C1)", "Zeitung und Artikeln lesen", "Prüfung Zertifikat C1", "Prüfung Zertifikat C1", "Prüfung Zertifikat C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Überblick Buch mit Test R", "Wochenplanung"]
            )
        },
        "11": {
            "Samstag": generateDaySchedule(
                ["Zeitung und Artikel lesen (Teil Lesen C1)", "Zeitung und Artikel lesen", "Prüfung Zertifikat C1 (Lesen)", "Prüfung Zertifikat C1 (Hören)", "Prüfung Zertifikat C1 (Schreiben)", "Gemüse und Obst / Analyse"],
                ["Musik", "Sport", "Prüfung Zertifikat C1 (Sprechen)", "Überblick Buch mit Test R"]
            ),
            "Sonntag": generateDaySchedule(
                ["Während des Hörens schreiben (C1)", "Während des Hörens schreiben", "Prüfung Zertifikat C1", "Prüfung Zertifikat C1", "Prüfung Zertifikat C1", "Gemüse und Obst / Analyse"],
                ["Musik", "Sport", "Deutsch Review", "Überblick Buch mit Test R"]
            ),
            "Montag": generateDaySchedule(
                ["Mit GPT sprechen und Gespräch schauen (C1)", "Mit GPT sprechen", "Mit GPT sprechen", "Prüfung Zertifikat C1", "Prüfung Zertifikat C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Deutsch Review", "Überblick Buch mit Test R"]
            ),
            "Dienstag": generateDaySchedule(
                ["Businessplan und Artikel schreiben (C1)", "Businessplan und Artikel schreiben", "Prüfung Zertifikat C1", "Prüfung Zertifikat C1", "Prüfung Zertifikat C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Deutsch Review", "Überblick Buch mit Test R"]
            ),
            "Mittwoch": generateDaySchedule(
                ["Während des Hörens schreiben", "Während des Hörens schreiben", "Prüfung Zertifikat C1", "Prüfung Zertifikat C1", "Prüfung Zertifikat C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Deutsch Review", "Überblick Buch mit Test R"]
            ),
            "Donnerstag": generateDaySchedule(
                ["Mit GPT sprechen und Gespräch schauen", "Mit GPT sprechen", "Mit GPT sprechen", "Prüfung Zertifikat C1", "Prüfung Zertifikat C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Deutsch Review", "Überblick Buch mit Test R"]
            ),
            "Freitag": generateDaySchedule(
                ["Deutsche Filme / Vorbereitung C1 Prüfung", "Deutsche Filme", "Forschen über Medikamente", "Forschen über Medikamente", "Gemüse und Obst", "Deutsche Filme"],
                ["Musik", "Sport", "Überblick Buch mit Test R", "Wochenplanung"]
            )
        },
        "12": {
            "Samstag": generateDaySchedule(
                ["Zeitung und Artikel lesen (Teil Lesen C1)", "Zeitung und Artikel lesen", "Prüfung Zertifikat C1 (Lesen)", "Prüfung Zertifikat C1 (Hören)", "Prüfung Zertifikat C1 (Schreiben)", "Gemüse und Obst / Analyse"],
                ["Musik", "Sport", "Prüfung Zertifikat C1 (Sprechen)", "Überblick Buch mit Test R"]
            ),
            "Sonntag": generateDaySchedule(
                ["Während des Hörens schreiben (C1)", "Während des Hörens schreiben", "Prüfung Zertifikat C1", "Prüfung Zertifikat C1", "Prüfung Zertifikat C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Deutsch Review", "Überblick Buch mit Test R"]
            ),
            "Montag": generateDaySchedule(
                ["Mit GPT sprechen und Gespräch schauen", "Mit GPT sprechen", "Mit GPT sprechen", "Prüfung Zertifikat C1", "Prüfung Zertifikat C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Deutsch Review", "Überblick Buch mit Test R"]
            ),
            "Dienstag": generateDaySchedule(
                ["Businessplan und Artikel schreiben", "Businessplan und Artikel schreiben", "Prüfung Zertifikat C1", "Prüfung Zertifikat C1", "Prüfung Zertifikat C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Deutsch Review", "Überblick Buch mit Test R"]
            ),
            "Mittwoch": generateDaySchedule(
                ["Während des Hörens schreiben", "Während des Hörens schreiben", "Prüfung Zertifikat C1", "Prüfung Zertifikat C1", "Prüfung Zertifikat C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Deutsch Review", "Überblick Buch mit Test R"]
            ),
            "Donnerstag": generateDaySchedule(
                ["Mit GPT sprechen und Gespräch schauen", "Mit GPT sprechen", "Mit GPT sprechen", "Prüfung Zertifikat C1", "Prüfung Zertifikat C1", "Gemüse und Obst"],
                ["Musik", "Sport", "Deutsch Review", "Überblick Buch mit Test R"]
            ),
            "Freitag": generateDaySchedule(
                ["Deutsche Filme / Vorbereitung C1 Prüfung", "Deutsche Filme", "Businessplan überprüfen", "Businessplan überprüfen", "Gemüse und Obst", "Deutsche Filme"],
                ["Musik", "Sport", "Überblick Buch mit Test R", "Wochenplanung"]
            )
        }
    };

    // --- 5. Chart.js Initialization & Dynamic Updates ---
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

    // --- 6. Schedule Rendering Logic ---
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
                
                tasksHTML += `
                    <div class="task-item">
                        <input type="checkbox" class="task-checkbox" data-id="${taskId}" ${isChecked}>
                        <div class="task-content">
                            <span class="task-time">${t.time}</span>
                            <span class="task-name" id="name-${taskId}">${t.task}</span>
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

        container.querySelectorAll('.task-checkbox').forEach(box => {
            box.addEventListener('change', (e) => {
                const id = e.target.getAttribute('data-id');
                const currentSaved = JSON.parse(localStorage.getItem('azadipour_tasks')) || {};
                currentSaved[id] = e.target.checked;
                localStorage.setItem('azadipour_tasks', JSON.stringify(currentSaved));
            });
        });
    }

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
});
