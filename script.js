
// =====================================
// PAGE NAVIGATION
// =====================================

const pageNames = [
  "home", "roadmap", "schedule", "quiz",
  "playground", "dashboard", "planner", "faq"
];

function showPage(page) {
  if (!pageNames.includes(page)) page = "home";

  document.querySelectorAll(".page").forEach(section => {
    section.classList.remove("active");
  });

  document.getElementById(page).classList.add("active");

  document.querySelectorAll("#navLinks a").forEach(link => {
    link.classList.toggle(
      "active-link",
      link.getAttribute("href") === "#" + page
    );
  });

  history.replaceState(null, "", "#" + page);

  document.getElementById("navLinks").classList.remove("show");

  if (page === "dashboard") updateDashboard();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("show");
}

function goToSignup() {
  showPage("home");
  setTimeout(() => {
    document.getElementById("signup").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
    document.getElementById("studentName").focus({ preventScroll: true });
  }, 100);
}

// Support browser back/forward and direct page links
window.addEventListener("hashchange", () => {
  const page = location.hash.substring(1) || "home";
  showPage(page);
});

document.addEventListener("DOMContentLoaded", () => {
  const initialPage = location.hash.substring(1) || "home";
  showPage(initialPage);
});


// =====================================
// DARK / LIGHT THEME
// =====================================

function toggleTheme() {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("consistencyTheme", isDark ? "dark" : "light");

  document.querySelector(".theme-button").textContent =
    isDark ? "☀" : "☾";
}

if (localStorage.getItem("consistencyTheme") === "dark") {
  document.body.classList.add("dark");
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelector(".theme-button").textContent = "☀";
  });
}


// =====================================
// PYTHON ROADMAP
// =====================================

const roadmapTopics = [
  "Introduction to Python, installation and first program",
  "Variables, data types and input/output",
  "Operators and expressions",
  "Conditional statements: if, elif and else",
  "Loops: for, while, break and continue",
  "Strings and string methods",
  "Lists and list operations",
  "Tuples, sets and dictionaries",
  "Functions and parameters",
  "Recursion and problem-solving basics",
  "Modules, packages and exception handling",
  "File handling, OOP basics and final revision"
];

function buildRoadmap() {
  const container = document.getElementById("roadmapList");

  container.innerHTML = roadmapTopics.map((topic, index) => {
    const week = index + 1;
    const startDay = (index * 7) + 1;
    const endDay = startDay + 6;

    return `
      <article class="roadmap-week">
        <h3>Week ${week}</h3>
        <p>${topic}</p>
        <small>Days ${startDay}–${endDay}</small>
      </article>
    `;
  }).join("");
}

buildRoadmap();


// =====================================
// SIGNUP FORM
// =====================================

const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("studentName").value.trim();
  const email = document.getElementById("studentEmail").value.trim();
  const phone = document.getElementById("studentPhone").value.trim();
  const message = document.getElementById("formMessage");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^[6-9][0-9]{9}$/;

  if (name.length < 2) {
    showFormMessage("Please enter a valid name.", "error");
    return;
  }

  if (!emailPattern.test(email)) {
    showFormMessage("Please enter a valid email address.", "error");
    return;
  }

  if (!phonePattern.test(phone)) {
    showFormMessage("Enter a valid 10-digit Indian phone number.", "error");
    return;
  }

  const registration = {
    name,
    email,
    phone,
    registeredAt: new Date().toISOString()
  };

  // Demo only: store registration on this browser.
  // No server or email submission is connected.
  localStorage.setItem(
    "consistencyRegistration",
    JSON.stringify(registration)
  );

  showFormMessage(
    "🎉 Thank you, " + name + "! Your details passed validation. This demo does not send them to a server.",
    "success"
  );

  signupForm.reset();
});

function showFormMessage(message, type) {
  const element = document.getElementById("formMessage");
  element.textContent = message;
  element.className = "form-message " + type;
}


// =====================================
// QUIZ
// =====================================

const quizQuestions = [
  {
    question: "Which function is used to display output in Python?",
    options: ["input()", "print()", "display()", "show()"],
    answer: 1,
    explanation: "print() displays output on the screen."
  },
  {
    question: "Which data type stores True or False?",
    options: ["int", "str", "bool", "float"],
    answer: 2,
    explanation: "The bool data type stores True or False values."
  },
  {
    question: "Which symbol is used for comments in Python?",
    options: ["//", "#", "/*", "--"],
    answer: 1,
    explanation: "Python uses # for single-line comments."
  },
  {
    question: "Which keyword is used to define a function?",
    options: ["function", "define", "fun", "def"],
    answer: 3,
    explanation: "The def keyword is used to define a Python function."
  },
  {
    question: "What is the output of 5 // 2?",
    options: ["2.5", "3", "2", "1"],
    answer: 2,
    explanation: "// performs floor division. The result is 2."
  }
];

let currentQuestion = 0;
let score = 0;
let questionAnswered = false;

function loadQuestion() {
  const question = quizQuestions[currentQuestion];

  document.getElementById("questionCount").textContent =
    `Question ${currentQuestion + 1} of ${quizQuestions.length}`;

  document.getElementById("quizScore").textContent =
    `Score: ${score}`;

  document.getElementById("questionText").textContent =
    question.question;

  document.getElementById("quizProgress").style.width =
    `${(currentQuestion / quizQuestions.length) * 100}%`;

  document.getElementById("answerFeedback").textContent = "";
  document.getElementById("nextQuestion").disabled = true;
  document.getElementById("quizResult").textContent = "";

  const optionsContainer = document.getElementById("answerOptions");
  optionsContainer.innerHTML = "";

  questionAnswered = false;

  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "answer-option";
    button.textContent = option;
    button.type = "button";

    button.addEventListener("click", () => selectAnswer(index, button));

    optionsContainer.appendChild(button);
  });
}

function selectAnswer(selectedIndex, selectedButton) {
  if (questionAnswered) return;

  questionAnswered = true;

  const question = quizQuestions[currentQuestion];
  const buttons = document.querySelectorAll(".answer-option");

  buttons.forEach(button => button.disabled = true);

  if (selectedIndex === question.answer) {
    score++;
    selectedButton.classList.add("correct");
    document.getElementById("answerFeedback").textContent =
      "✓ Correct! " + question.explanation;

    updateXP(10);
    saveQuizCorrect();
    markStudyToday();
  } else {
    selectedButton.classList.add("wrong");
    buttons[question.answer].classList.add("correct");

    document.getElementById("answerFeedback").textContent =
      "✗ Not quite. " + question.explanation;
  }

  document.getElementById("quizScore").textContent = "Score: " + score;
  document.getElementById("nextQuestion").disabled = false;
}

function nextQuestion() {
  if (!questionAnswered) return;

  currentQuestion++;

  if (currentQuestion < quizQuestions.length) {
    loadQuestion();
  } else {
    finishQuiz();
  }
}

function finishQuiz() {
  document.getElementById("questionCount").textContent = "Quiz Completed!";
  document.getElementById("questionText").textContent = "Well done!";
  document.getElementById("answerOptions").innerHTML = "";
  document.getElementById("answerFeedback").textContent = "";
  document.getElementById("quizProgress").style.width = "100%";
  document.getElementById("nextQuestion").disabled = true;

  const percentage = Math.round((score / quizQuestions.length) * 100);

  document.getElementById("quizResult").textContent =
    `Your score: ${score}/${quizQuestions.length} (${percentage}%)`;

  localStorage.setItem("lastQuizScore", score);
  updateDashboard();
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  loadQuestion();
}

loadQuestion();

function saveQuizCorrect() {
  const total = Number(localStorage.getItem("quizCorrect") || 0);
  localStorage.setItem("quizCorrect", total + 1);
}


// =====================================
// PYTHON PLAYGROUND
// =====================================

let pyodideInstance = null;
let pythonLoading = false;

async function runPython() {
  const output = document.getElementById("pythonOutput");
  const code = document.getElementById("pythonCode").value;

  output.textContent = "Loading Python...";

  try {
    if (!pyodideInstance) {
      if (pythonLoading) {
        output.textContent = "Python is still loading. Please try again.";
        return;
      }

      pythonLoading = true;
      pyodideInstance = await loadPyodide();
      pythonLoading = false;
    }

    let printedOutput = "";

    pyodideInstance.setStdout({
      batched: text => {
        printedOutput += text + "\n";
      }
    });

    pyodideInstance.setStderr({
      batched: text => {
        printedOutput += text + "\n";
      }
    });

    await pyodideInstance.runPythonAsync(code);

    output.textContent = printedOutput || "Code executed successfully. No output.";
    updateXP(5);
    markStudyToday();

  } catch (error) {
    pythonLoading = false;
    output.textContent = "Error:\n" + error.message;
  }
}

function clearOutput() {
  document.getElementById("pythonOutput").textContent =
    "Your output will appear here...";
}


// =====================================
// STUDY PLANNER
// =====================================

let tasks = JSON.parse(localStorage.getItem("studyTasks") || "[]");

function saveTasks() {
  localStorage.setItem("studyTasks", JSON.stringify(tasks));
}

function renderTasks() {
  const list = document.getElementById("taskList");
  const empty = document.getElementById("emptyTasks");

  list.innerHTML = "";

  empty.style.display = tasks.length === 0 ? "block" : "none";

  tasks.forEach(task => {
    const item = document.createElement("div");
    item.className = "task-item" + (task.done ? " completed" : "");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.setAttribute("aria-label", "Mark task complete");

    checkbox.addEventListener("change", () => {
      if (!task.done && checkbox.checked) {
        updateXP(5);
        markStudyToday();
      }

      task.done = checkbox.checked;
      saveTasks();
      renderTasks();
      updateDashboard();
    });

    const text = document.createElement("span");
    text.textContent = task.text;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", "Delete task");

    deleteButton.addEventListener("click", () => {
      tasks = tasks.filter(t => t.id !== task.id);
      saveTasks();
      renderTasks();
      updateDashboard();
    });

    item.append(checkbox, text, deleteButton);
    list.appendChild(item);
  });
}

document.getElementById("taskForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const input = document.getElementById("taskInput");
  const text = input.value.trim();

  if (!text) return;

  tasks.push({
    id: Date.now(),
    text,
    done: false
  });

  saveTasks();
  renderTasks();
  input.value = "";
  input.focus();
});

renderTasks();


// =====================================
// XP AND DAILY STREAK
// =====================================

function updateXP(points) {
  const current = Number(localStorage.getItem("consistencyXP") || 0);
  localStorage.setItem("consistencyXP", current + points);
  updateDashboard();
}

function markStudyToday() {
  const today = new Date().toLocaleDateString("en-CA");
  const lastDay = localStorage.getItem("lastStudyDate");

  if (lastDay === today) return;

  let streak = Number(localStorage.getItem("studyStreak") || 0);

  if (lastDay) {
    const previous = new Date(lastDay + "T00:00:00");
    const current = new Date(today + "T00:00:00");
    const difference = Math.round((current - previous) / 86400000);

    if (difference === 1) {
      streak++;
    } else {
      streak = 1;
    }
  } else {
    streak = 1;
  }

  localStorage.setItem("studyStreak", streak);
  localStorage.setItem("lastStudyDate", today);

  updateDashboard();
}


// =====================================
// DASHBOARD
// =====================================

function updateDashboard() {
  const xp = Number(localStorage.getItem("consistencyXP") || 0);
  const streak = Number(localStorage.getItem("studyStreak") || 0);
  const correct = Number(localStorage.getItem("quizCorrect") || 0);
  const completed = tasks.filter(task => task.done).length;

  document.getElementById("xpValue").textContent = xp + " XP";
  document.getElementById("streakValue").textContent = streak + " Days";
  document.getElementById("quizValue").textContent = correct;
  document.getElementById("taskValue").textContent = completed;

  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  document.getElementById("taskProgress").style.width = progress + "%";
  document.getElementById("progressLabel").textContent =
    progress + "% tasks completed";

  document.getElementById("badgeQuiz").classList.toggle("unlocked", correct > 0);
  document.getElementById("badgeTasks").classList.toggle("unlocked", completed >= 5);
  document.getElementById("badgeStreak").classList.toggle("unlocked", streak >= 3);
}

updateDashboard();
