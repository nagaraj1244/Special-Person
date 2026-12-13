        let code = "";
        const correctCode = "0407";

        function updateBoxes() {
            for (let i = 0; i < 4; i++) {
                document.getElementById("box" + (i + 1)).value =
                    code[i] ? "❤️" : "";
            }
        }

        function addNumber(number) {
            if (code.length < 4) {
                code += number;
                updateBoxes();
                document.getElementById("message").innerHTML = "";
            }
        }

        function deleteNumber() {
            code = code.slice(0, -1);
            updateBoxes();
        }

        function checkCode() {
            if (code.length !== 4) {
                document.getElementById("message").innerHTML =
                    "Please enter 4 digit code 💗";
                return;
            }

            if (code === correctCode) {
                window.location.href = "home.html";
            } else {
                document.getElementById("message").innerHTML =
                    "Wrong code! Try again 💔";

                code = "";
                updateBoxes();
            }
        }
if (code === correctCode) {
    window.location.href = "home.html";
}

// Hearts Following Mouse Cursor

document.addEventListener("mousemove", function(event) {
    if (Math.random() > 0.3) return;

    let heart = document.createElement("div");
    heart.className = "cursor-heart";
    heart.innerHTML = "💗";
    heart.style.left = event.clientX + "px";
    heart.style.top = event.clientY + "px";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 1000);
});

// Sparkles on Click

document.addEventListener("click", function(event) {
    let sparkle = document.createElement("div");
    sparkle.className = "click-sparkle";
    sparkle.innerHTML = "✨";
    sparkle.style.left = event.clientX + "px";
    sparkle.style.top = event.clientY + "px";

    document.body.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 800);
});

// Romantic Day and Night Theme

let savedTheme = localStorage.getItem("romanticTheme") || "day";

function applyTheme(theme) {
    document.body.setAttribute("data-theme", theme);

    let button = document.getElementById("themeToggle");

    if (button) {
        button.innerHTML = theme === "day"
            ? "🌙 Night Mode"
            : "☀️ Day Mode";
    }

    localStorage.setItem("romanticTheme", theme);
}

// Create Theme Button

let themeButton = document.createElement("button");

themeButton.id = "themeToggle";

themeButton.onclick = function() {
    savedTheme = savedTheme === "day" ? "night" : "day";
    applyTheme(savedTheme);
};

document.addEventListener("DOMContentLoaded", function() {
    document.body.appendChild(themeButton);
    applyTheme(savedTheme);
});