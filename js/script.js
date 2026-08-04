// ===============================
// Planner v1.0
// script.js
// ===============================

// 메뉴 활성화
const menuButtons = document.querySelectorAll(".menu");

menuButtons.forEach(button => {

    button.addEventListener("click", () => {

        menuButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

    });

});

// 일정 추가 버튼
const addButton = document.querySelector(".addBtn");

addButton.addEventListener("click", () => {

    alert("🚧 일정 추가 기능은 Planner v2에서 구현됩니다.");

});

// 체크박스 완료 처리
const tasks = document.querySelectorAll(".task");

tasks.forEach(task => {

    const checkbox = task.querySelector("input");

    checkbox.addEventListener("change", () => {

        const text = task.querySelector("span");

        if (checkbox.checked) {

            text.style.textDecoration = "line-through";
            text.style.opacity = "0.5";

        } else {

            text.style.textDecoration = "none";
            text.style.opacity = "1";

        }

    });

});

// AI 입력
const input = document.querySelector(".inputBox input");
const sendButton = document.querySelector(".inputBox button");
const chat = document.querySelector(".chat");

function sendMessage() {

    const message = input.value.trim();

    if (message === "") return;

    const userMessage = document.createElement("div");

    userMessage.className = "ai";

    userMessage.style.marginTop = "15px";
    userMessage.style.background = "#6f6bff";
    userMessage.style.color = "white";

    userMessage.innerHTML = message;

    chat.appendChild(userMessage);

    input.value = "";

    setTimeout(() => {

        const ai = document.createElement("div");

        ai.className = "ai";

        ai.style.marginTop = "15px";

        ai.innerHTML =
        "🤖 AI 기능은 Planner v2에서 연결됩니다.<br><br>현재는 UI만 구현되어 있습니다.";

        chat.appendChild(ai);

        chat.scrollTop = chat.scrollHeight;

    }, 700);

}

sendButton.addEventListener("click", sendMessage);

input.addEventListener("keydown", e => {

    if (e.key === "Enter") {

        sendMessage();

    }

});

console.log("Planner v1.0 Loaded");