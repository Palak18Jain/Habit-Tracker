document.addEventListener("DOMContentLoaded", function () {

    
    const btn1 = document.querySelector(".btn1");      
    const btn2 = document.querySelector(".button2");
    const inp = document.querySelector(".inp");
    const backp = document.querySelector(".backp");
    const habitList = document.querySelector(".habit-list");

 
    if (btn1) {
        btn1.addEventListener("click", (e) => {
            e.preventDefault(); 
            window.location.href = "my_habit.html";
        });
    }

  
    function getTodayDate() {
        return new Date().toDateString();
    }

    let habits = JSON.parse(localStorage.getItem("habits")) || [];

    function saveHabits() {
        localStorage.setItem("habits", JSON.stringify(habits));
    }

    /* ===== PAGE LOAD (MY HABIT PAGE) ===== */
    if (habitList) {
        habitList.innerHTML = "";

        if (habits.length > 0 && backp) {
            backp.remove();
        }

        habits.forEach(renderHabit);
    }

    if (btn2 && inp && habitList) {
        btn2.addEventListener("click", () => {

            if (!inp.value.trim()) {
                alert("Please enter a habit!");
                return;
            }

            const habit = {
                id: Date.now(),
                name: inp.value,
                streak: 0,
                history: []
            };

            habits.push(habit);
            saveHabits();
            renderHabit(habit);
            renderWeeklyProgress();
            renderStats();

            inp.value = "";
        });
    }

   
    function renderHabit(habit) {
        if (!habitList) return;

        const card = document.createElement("div");
        card.className = "card3";

        const box2 = document.createElement("div");
        const h3 = document.createElement("h3");
        const p = document.createElement("p");

        h3.textContent = habit.name;
        p.textContent = `Streak: ${habit.streak} days`;

        box2.append(h3, p);

        const box3 = document.createElement("div");
        box3.className = "box3";

        const done = document.createElement("button");
        done.className = "done";
        done.textContent = "Done";

        const reset = document.createElement("button");
        reset.className = "reset";
        reset.textContent = "Reset";

        const cross = document.createElement("button");
        cross.className = "cross";
        cross.textContent = "X";


        box3.append(done, reset, cross);
        card.append(box2, box3);
        habitList.appendChild(card);

        done.addEventListener("click", () => {
            const today = getTodayDate();

            if (habit.history.includes(today)) {
                alert("Already done today!");
                return;
            }

            habit.history.push(today);
            habit.streak++;
            p.textContent = `Streak: ${habit.streak} days`;

            saveHabits();
            renderWeeklyProgress();
            renderStats();
        });

        reset.addEventListener("click", () => {
            if (!confirm("Reset streak?")) return;

            habit.streak = 0;
            habit.history = [];
            p.textContent = "Streak: 0 days";

            saveHabits();
            renderWeeklyProgress();
            renderStats();
        });

        cross.addEventListener("click", () => {
            if (!confirm("Delete habit?")) return;

            habits = habits.filter(h => h.id !== habit.id);
            saveHabits();
            card.remove();

            renderWeeklyProgress();
            renderStats();
        });
    }

  
    function renderWeeklyProgress() {
        const table = document.getElementById("progress-table");
        if (!table) return;

        table.innerHTML = "";

        const days = [];
        for (let i = 6; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            days.push(d);
        }

        const header = document.createElement("tr");
        header.innerHTML = "<th>Habit</th>";

        days.forEach(day => {
            const th = document.createElement("th");
            th.textContent = day.toLocaleDateString("en-US", { weekday: "short" });
            header.appendChild(th);
        });

        table.appendChild(header);

        habits.forEach(habit => {
            const row = document.createElement("tr");

            const nameCell = document.createElement("td");
            nameCell.textContent = habit.name;
            row.appendChild(nameCell);

            days.forEach(day => {
                const cell = document.createElement("td");
                const dateStr = day.toDateString();

                cell.innerHTML = habit.history.includes(dateStr)
                    ? `<span class="status-dot completed"></span>`
                    : `<span class="status-dot"></span>`;

                row.appendChild(cell);
            });

            table.appendChild(row);
        });
    }

    function renderStats() {
        const totalHabitsEl = document.getElementById("total-habits");
        const totalStreakEl = document.getElementById("total-streak");
        const completionEl = document.getElementById("completion-rate");

        if (!totalHabitsEl || !totalStreakEl || !completionEl) return;

        const totalHabits = habits.length;
        const totalStreak = habits.reduce((sum, h) => sum + h.streak, 0);
        const avg = totalHabits ? Math.round(totalStreak / totalHabits) : 0;

        totalHabitsEl.textContent = totalHabits;
        totalStreakEl.textContent = totalStreak;
        completionEl.textContent = avg ? `Avg ${avg} days` : "0";
    }

  
    renderWeeklyProgress();
    renderStats();

});
