const output = document.getElementById("output");

function logMessage(message) {
    const p = document.createElement("p");
    p.textContent = message;
    output.appendChild(p);
}

function OpeningCeremony(callback) {
    logMessage("🏁 Opening Ceremony Started!");

    const score = {
        Red: 0,
        Blue: 0,
        Green: 0,
        Yellow: 0
    };

    let seconds = 0;

    const interval = setInterval(() => {
        seconds++;
        logMessage(`Opening Ceremony... ${seconds}s`);

        if (seconds === 3) {
            clearInterval(interval);
            callback(score, Race100M);
        }
    }, 1000);
}

function Race100M(score, callback) {
    logMessage("🏃 100M Race Started...");
    logMessage(`Previous Scores: ${JSON.stringify(score)}`);

    setTimeout(() => {
        const raceResults = [
            { color: "Red", time: Math.random() * 6 + 10 },
            { color: "Blue", time: Math.random() * 6 + 10 },
            { color: "Green", time: Math.random() * 6 + 10 },
            { color: "Yellow", time: Math.random() * 6 + 10 }
        ];

        raceResults.sort((a, b) => a.time - b.time);

        score[raceResults[0].color] += 50;
        score[raceResults[1].color] += 25;

        logMessage(
            `Race Winner: ${raceResults[0].color} (+50 points)`
        );
        logMessage(
            `Second Place: ${raceResults[1].color} (+25 points)`
        );
        logMessage(`Updated Scores: ${JSON.stringify(score)}`);

        callback(score, LongJump);
    }, 3000);
}

function LongJump(score, callback) {
    logMessage("🤸 Long Jump Started...");
    logMessage(`Previous Scores: ${JSON.stringify(score)}`);

    setTimeout(() => {
        const colors = ["Red", "Blue", "Green", "Yellow"];
        const winner =
            colors[Math.floor(Math.random() * colors.length)];

        score[winner] += 150;

        logMessage(`${winner} won Long Jump (+150 points)`);
        logMessage(`Updated Scores: ${JSON.stringify(score)}`);

        callback(score, HighJump);
    }, 2000);
}

function HighJump(score, callback) {
    logMessage("🏆 High Jump Started...");
    logMessage(`Previous Scores: ${JSON.stringify(score)}`);

    const userInput = prompt(
        "Which color secured the highest jump? (Red, Blue, Green, Yellow)"
    );

    if (userInput) {
        const color =
            userInput.charAt(0).toUpperCase() +
            userInput.slice(1).toLowerCase();

        if (score.hasOwnProperty(color)) {
            score[color] += 100;
            logMessage(`${color} gets +100 points`);
        } else {
            logMessage("Invalid color entered");
        }
    } else {
        logMessage("No input provided");
    }

    logMessage(`Updated Scores: ${JSON.stringify(score)}`);

    callback(score);
}

function AwardCeremony(score) {
    logMessage("🎉 Award Ceremony Started");

    const ranking = Object.entries(score).sort(
        (a, b) => b[1] - a[1]
    );

    logMessage(
        `🥇 First Place: ${ranking[0][0]} (${ranking[0][1]} points)`
    );
    logMessage(
        `🥈 Second Place: ${ranking[1][0]} (${ranking[1][1]} points)`
    );
    logMessage(
        `🥉 Third Place: ${ranking[2][0]} (${ranking[2][1]} points)`
    );
}

document.getElementById("startBtn").addEventListener("click", () => {
    output.innerHTML = "";

    OpeningCeremony((score, nextEvent) => {
        nextEvent(score, (score, nextEvent) => {
            nextEvent(score, (score, nextEvent) => {
                nextEvent(score, AwardCeremony);
            });
        });
    });
});