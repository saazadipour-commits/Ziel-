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

    // --- 3. Dynamic Date Calculation (Starts on Saturday) ---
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

    // --- 4. Complete Schedule Data (All 12 Weeks) ---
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
        },
        "6": {
            "Samstag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:50", task: "Wortschatz C1 Bammoz / Teil Lesen" }, { time: "6:00", task: "Zeitungslesen" }, { time: "7:00", task: "Zeitungslesen" }, { time: "8:00", task: "Prüfung Zertifikat C1 (Lesen, Hören, Schreiben, Sprechen)" }, { time: "10:00", task: "Gemüse und Obst / Sport" }, { time: "12:00", task: "Überblick Buch mit Test R FSP" }],
            "Sonntag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:50", task: "Vorbereitung Prüfung Mathematik FSP" }, { time: "6:00", task: "Vorbereitung Prüfung Chemie FSP" }, { time: "8:00", task: "Vorbereitung Prüfung Biologie FSP" }, { time: "9:00", task: "Vorbereitung Prüfung Physik FSP" }, { time: "10:00", task: "Teil Hören C1" }, { time: "11:00", task: "Gemüse und Obst / Sport" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Montag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Plan schreiben und Artikel schreiben (Teil Schreiben C1)" }, { time: "7:00", task: "Prüfung Zertifikat C1 (Lesen, Hören, Schreiben, Sprechen)" }, { time: "10:00", task: "Gemüse und Obst / Sport" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Dienstag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:50", task: "Vorbereitung Prüfung Mathematik FSP" }, { time: "6:00", task: "Vorbereitung Prüfung Chemie FSP" }, { time: "7:00", task: "Vorbereitung Prüfung Biologie FSP" }, { time: "8:00", task: "Vorbereitung Prüfung Physik FSP" }, { time: "9:00", task: "Teil Sprechen C1" }, { time: "10:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Mittwoch": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Mit GPT sprechen (Teil Sprechen C1)" }, { time: "5:00", task: "Mit GPT sprechen (Teil Sprechen C1)" }, { time: "6:00", task: "Mit GPT sprechen (Teil Sprechen C1)" }, { time: "7:00", task: "Mit GPT sprechen (Teil Sprechen C1)" }, { time: "8:00", task: "Prüfung Zertifikat C1 (Lesen, Hören, Schreiben, Sprechen)" }, { time: "10:00", task: "Gemüse und Obst / Sport" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Donnerstag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:50", task: "Vorbereitung Prüfung Mathematik FSP" }, { time: "6:00", task: "Vorbereitung Prüfung Chemie FSP" }, { time: "8:00", task: "Vorbereitung Prüfung Biologie FSP" }, { time: "9:00", task: "Vorbereitung Prüfung Physik FSP" }, { time: "10:00", task: "Teil Hören C1" }, { time: "11:00", task: "Gemüse und Obst / Sport" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Freitag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Während des Hörens Podcast schreiben (Teil Hören C1)" }, { time: "8:00", task: "Prüfung Zertifikat C1 (Lesen, Hören, Schreiben, Sprechen)" }, { time: "10:00", task: "Gemüse und Obst" }, { time: "11:00", task: "Deutscher Film" }, { time: "12:00", task: "Überblick Buch mit Test R" }]
        },
        "7": {
            "Samstag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:50", task: "Podcast oder Musik hören und währenddessen mitschreiben (Teil Hören C1)" }, { time: "7:00", task: "Podcast oder Musik hören und währenddessen mitschreiben" }, { time: "8:00", task: "Prüfung Zertifikat C1 (Lesen, Hören, Schreiben, Sprechen)" }, { time: "10:00", task: "Gemüse und Obst / Sport" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Sonntag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:50", task: "Vorbereitung Prüfung Mathematik FSP" }, { time: "6:00", task: "Vorbereitung Prüfung Chemie FSP" }, { time: "8:00", task: "Vorbereitung Prüfung Biologie FSP" }, { time: "9:00", task: "Vorbereitung Prüfung Physik FSP" }, { time: "10:00", task: "Sprechen mit GPT (Teil Sprechen C1)" }, { time: "11:00", task: "Gemüse und Obst / Sport" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Montag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Podcast oder Musik hören und währenddessen mitschreiben" }, { time: "7:00", task: "Prüfung Zertifikat C1" }, { time: "10:00", task: "Gemüse und Obst / Sport" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Dienstag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:50", task: "Vorbereitung Prüfung Mathematik FSP" }, { time: "6:00", task: "Vorbereitung Prüfung Chemie FSP" }, { time: "8:00", task: "Vorbereitung Prüfung Biologie FSP" }, { time: "9:00", task: "Vorbereitung Prüfung Physik FSP" }, { time: "10:00", task: "Sprechen mit GPT" }, { time: "11:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Mittwoch": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Mit GPT sprechen (Teil Sprechen C1)" }, { time: "8:00", task: "Prüfung Zertifikat C1 (Lesen, Hören, Schreiben, Sprechen)" }, { time: "10:00", task: "Gemüse und Obst / Sport" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Donnerstag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:50", task: "Vorbereitung Prüfung Mathematik FSP" }, { time: "6:00", task: "Vorbereitung Prüfung Chemie FSP" }, { time: "8:00", task: "Vorbereitung Prüfung Biologie FSP" }, { time: "9:00", task: "Vorbereitung Prüfung Physik FSP" }, { time: "10:00", task: "Sprechen mit GPT" }, { time: "11:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Freitag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Deutscher Film / Vorbereitung C1 Prüfung" }, { time: "7:00", task: "Forschen über Medikamente" }, { time: "10:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }]
        },
        "8": {
            "Samstag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Podcast oder Musik hören und währenddessen mitschreiben (Teil Hören C1)" }, { time: "7:00", task: "Prüfung Zertifikat C1 (Lesen, Hören, Schreiben, Sprechen)" }, { time: "10:00", task: "Gemüse und Obst / Analyse" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Sonntag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:50", task: "Vorbereitung Prüfung Mathematik FSP" }, { time: "6:00", task: "Vorbereitung Prüfung Chemie FSP" }, { time: "8:00", task: "Vorbereitung Prüfung Biologie FSP" }, { time: "9:00", task: "Vorbereitung Prüfung Physik FSP" }, { time: "10:00", task: "Sprechen mit GPT (Teil Sprechen C1)" }, { time: "11:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Montag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Artikel über robotischen Herzchirurgie schreiben (Teil Schreiben C1)" }, { time: "7:00", task: "Prüfung Zertifikat C1 (Lesen, Hören, Schreiben, Sprechen)" }, { time: "10:00", task: "Gemüse und Obst / Analyse" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Dienstag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:50", task: "Vorbereitung Prüfung Mathematik FSP" }, { time: "6:00", task: "Vorbereitung Prüfung Chemie FSP" }, { time: "8:00", task: "Vorbereitung Prüfung Biologie FSP" }, { time: "9:00", task: "Vorbereitung Prüfung Physik FSP" }, { time: "10:00", task: "Zeitung über Medizin lesen (Teil Lesen C1)" }, { time: "11:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Mittwoch": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Mit GPT sprechen (Teil Sprechen C1)" }, { time: "8:00", task: "Prüfung Zertifikat C1 (Lesen, Hören, Schreiben, Sprechen)" }, { time: "10:00", task: "Gemüse und Obst / Analyse" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Donnerstag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:50", task: "Vorbereitung Prüfung Mathematik FSP" }, { time: "6:00", task: "Vorbereitung Prüfung Chemie FSP" }, { time: "8:00", task: "Vorbereitung Prüfung Biologie FSP" }, { time: "9:00", task: "Vorbereitung Prüfung Physik FSP" }, { time: "10:00", task: "Während des Hörens Podcast schreiben (Teil Hören C1)" }, { time: "11:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Freitag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Artikel über robotischen Herzchirurgie schreiben" }, { time: "8:00", task: "Prüfung Zertifikat C1" }, { time: "10:00", task: "Deutscher Film" }, { time: "11:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }]
        },
        "9": {
            "Samstag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Zeitung und Artikel lesen (Teil Lesen C1)" }, { time: "7:00", task: "Prüfung Zertifikat C1 (Lesen, Hören, Schreiben, Sprechen)" }, { time: "10:00", task: "Gemüse und Obst / Sport" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Sonntag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:50", task: "Vorbereitung Prüfung Mathematik FSP" }, { time: "6:00", task: "Vorbereitung Prüfung Chemie FSP" }, { time: "8:00", task: "Vorbereitung Prüfung Biologie FSP" }, { time: "9:00", task: "Vorbereitung Prüfung Physik FSP" }, { time: "10:00", task: "Während des Hörens mitschreiben (Teil Hören C1)" }, { time: "11:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Montag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Mit GPT sprechen und Gespräch schauen (Teil Sprechen C1)" }, { time: "7:00", task: "Prüfung Zertifikat C1" }, { time: "10:00", task: "Gemüse und Obst / Sport" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Dienstag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Vorbereitung Prüfung Mathematik FSP" }, { time: "6:00", task: "Vorbereitung Prüfung Chemie FSP" }, { time: "8:00", task: "Vorbereitung Prüfung Biologie FSP" }, { time: "9:00", task: "Vorbereitung Prüfung Physik FSP" }, { time: "10:00", task: "Artikel über robotische Herzchirurgie schreiben (Teil Schreiben C1)" }, { time: "11:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Mittwoch": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Mit GPT sprechen (Teil Sprechen C1)" }, { time: "8:00", task: "Prüfung Zertifikat C1 (Lesen, Hören, Schreiben, Sprechen)" }, { time: "10:00", task: "Gemüse und Obst / Sport" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Donnerstag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:50", task: "Vorbereitung Prüfung Mathematik FSP" }, { time: "6:00", task: "Vorbereitung Prüfung Chemie FSP" }, { time: "8:00", task: "Vorbereitung Prüfung Biologie FSP" }, { time: "9:00", task: "Vorbereitung Prüfung Physik FSP" }, { time: "10:00", task: "Mit GPT sprechen und Gespräch schauen" }, { time: "11:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Freitag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Deutscher Film / Vorbereitung C1 Prüfung" }, { time: "7:00", task: "Prüfung Zertifikat C1 (Lesen, Hören, Schreiben, Sprechen)" }, { time: "10:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }]
        },
        "10": {
            "Samstag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Zeitung und Artikeln lesen (Teil Lesen C1)" }, { time: "8:00", task: "Prüfung Zertifikat C1 (Lesen, Hören, Schreiben, Sprechen)" }, { time: "10:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Sonntag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Während des Hörens schreiben (Teil Hören C1)" }, { time: "8:00", task: "Prüfung Zertifikat C1" }, { time: "10:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Montag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Business plan und Artikel schreiben (Teil Schreiben C1)" }, { time: "7:00", task: "Prüfung Zertifikat C1" }, { time: "10:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Dienstag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Mit GPT sprechen und Gespräch schauen (Teil Sprechen C1)" }, { time: "7:00", task: "Prüfung Zertifikat C1" }, { time: "10:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Mittwoch": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Mit GPT sprechen und Gespräch schauen" }, { time: "8:00", task: "Prüfung Zertifikat C1" }, { time: "10:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Donnerstag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Während des Hörens schreiben (Teil Hören C1)" }, { time: "8:00", task: "Prüfung Zertifikat C1" }, { time: "10:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Freitag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Zeitung und Artikeln lesen (Teil Lesen C1)" }, { time: "8:00", task: "Prüfung Zertifikat C1" }, { time: "10:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }]
        },
        "11": {
            "Samstag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Zeitung und Artikel lesen (Teil Lesen C1)" }, { time: "7:00", task: "Prüfung Zertifikat C1 (Lesen, Hören, Schreiben, Sprechen)" }, { time: "10:00", task: "Gemüse und Obst / Analyse" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Sonntag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Während des Hörens schreiben (Teil Hören C1)" }, { time: "8:00", task: "Prüfung Zertifikat C1" }, { time: "10:00", task: "Gemüse und Obst / Analyse" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Montag": [{ time: "2:30", task: "Aufstehen" }, { time: "2:40", task: "Frühstück" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Mit GPT sprechen und Gespräch schauen (Teil Sprechen C1)" }, { time: "7:00", task: "Prüfung Zertifikat C1" }, { time: "10:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Dienstag": [{ time: "2:30", task: "Aufstehen" }, { time: "2:40", task: "Frühstück" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Businessplan und Artikel schreiben (Teil Schreiben C1)" }, { time: "7:00", task: "Prüfung Zertifikat C1" }, { time: "10:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Mittwoch": [{ time: "2:30", task: "Aufstehen" }, { time: "2:40", task: "Frühstück" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Während des Hörens schreiben" }, { time: "8:00", task: "Prüfung Zertifikat C1" }, { time: "10:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Donnerstag": [{ time: "2:30", task: "Aufstehen" }, { time: "2:40", task: "Frühstück" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Mit GPT sprechen und Gespräch schauen" }, { time: "8:00", task: "Prüfung Zertifikat C1" }, { time: "10:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Freitag": [{ time: "2:30", task: "Aufstehen" }, { time: "2:40", task: "Frühstück" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Deutsch (Wortschatz und Leiter)" }, { time: "4:00", task: "Deutsche Filme / Vorbereitung C1 Prüfung" }, { time: "7:00", task: "Forschen über Medikamente" }, { time: "10:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }]
        },
        "12": {
            "Samstag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Zeitung und Artikel lesen (Teil Lesen C1)" }, { time: "7:00", task: "Prüfung Zertifikat C1 (Lesen, Hören, Schreiben, Sprechen)" }, { time: "10:00", task: "Gemüse und Obst / Analyse" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Sonntag": [{ time: "2:30", task: "Aufstehen / Zimmer aufräumen" }, { time: "2:40", task: "Frühstück (zwei Eier)" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Während des Hörens schreiben (Teil Hören C1)" }, { time: "8:00", task: "Prüfung Zertifikat C1" }, { time: "10:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Montag": [{ time: "2:30", task: "Aufstehen" }, { time: "2:40", task: "Frühstück" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Mit GPT sprechen und Gespräch schauen" }, { time: "7:00", task: "Prüfung Zertifikat C1" }, { time: "10:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Dienstag": [{ time: "2:30", task: "Aufstehen" }, { time: "2:40", task: "Frühstück" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Businessplan und Artikel schreiben" }, { time: "7:00", task: "Prüfung Zertifikat C1" }, { time: "10:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Mittwoch": [{ time: "2:30", task: "Aufstehen" }, { time: "2:40", task: "Frühstück" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Während des Hörens schreiben" }, { time: "8:00", task: "Prüfung Zertifikat C1" }, { time: "10:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Donnerstag": [{ time: "2:30", task: "Aufstehen" }, { time: "2:40", task: "Frühstück" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Der Wortschatz und Leiter" }, { time: "4:00", task: "Mit GPT sprechen und Gespräch schauen" }, { time: "8:00", task: "Prüfung Zertifikat C1" }, { time: "10:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }],
            "Freitag": [{ time: "2:30", task: "Aufstehen" }, { time: "2:40", task: "Frühstück" }, { time: "2:50", task: "Sport" }, { time: "3:00", task: "Deutsch (Wortschatz und Leiter)" }, { time: "4:00", task: "Deutsche Filme / Vorbereitung C1 Prüfung" }, { time: "7:00", task: "Businessplan überprüfen" }, { time: "10:00", task: "Gemüse und Obst" }, { time: "12:00", task: "Überblick Buch mit Test R" }]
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
            "Samstag": weekDates[0],
            "Sonntag": weekDates[1],
            "Montag": weekDates[2],
            "Dienstag": weekDates[3],
            "Mittwoch": weekDates[4],
            "Donnerstag": weekDates[5],
            "Freitag": weekDates[6]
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
