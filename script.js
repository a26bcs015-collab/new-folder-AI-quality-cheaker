
/* Get HTML elements */
const promptInput = document.getElementById("promptInput");
const checkBtn = document.getElementById("checkBtn");
const sampleBtn = document.getElementById("sampleBtn");
const clearBtn = document.getElementById("clearBtn");

const wordCount = document.getElementById("wordCount");
const errorMessage = document.getElementById("errorMessage");

const resultPlaceholder = document.getElementById("resultPlaceholder");
const resultContent = document.getElementById("resultContent");

const scoreValue = document.getElementById("scoreValue");
const rating = document.getElementById("rating");
const scoreMessage = document.getElementById("scoreMessage");

const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

const componentList = document.getElementById("componentList");
const suggestionList = document.getElementById("suggestionList");

// Sample prompt for students
const samplePrompt =
  "Act as a friendly computer science teacher. " +
  "Explain cloud computing to a first-year college student. " +
  "The student is a beginner and has no technical knowledge. " +
  "Use simple English and keep the explanation under 100 words. " +
  "Present the answer using three bullet points.";

// Component keywords and improvement tips
const components = [
  {
    name: "Role",
    keywords: ["act as", "role:", "you are a", "as a"],
    suggestion: "Add a role, such as 'Act as a friendly teacher' or 'Act as a career coach'."
  },
  {
    name: "Task",
    keywords: ["explain", "write", "create", "generate", "summarize",
      "describe", "analyze", "design", "compare", "list", "teach",
      "solve", "develop", "give", "make", "help"],
    suggestion: "Clearly state what you want the AI to do, such as explain, write, create, or summarize."
  },
  {
    name: "Context",
    keywords: ["context:", "for a beginner", "first-year", "college student",
      "student", "audience", "background", "who is", "who are", "about"],
    suggestion: "Add background information or explain who the answer is intended for."
  },
  {
    name: "Constraints",
    keywords: ["constraint", "within", "under", "limit", "simple english",
      "short", "brief", "word", "no more than", "only", "avoid",
      "must", "should", "using simple", "in simple"],
    suggestion: "Add rules such as word limits, language, tone, or things to avoid."
  },
  {
    name: "Output Format",
    keywords: ["output format", "bullet points", "bullets", "numbered list",
      "table", "paragraph", "steps", "format as", "json", "headings",
      "in points", "list format", "three points", "3 points"],
    suggestion: "Specify how you want the answer presented, such as bullets, a table, numbered steps, or a paragraph."
  }
];

// Update word count while typing
promptInput.addEventListener("input", () => {
  const text = promptInput.value.trim();
  const count = text === "" ? 0 : text.split(/\s+/).length;

  wordCount.textContent = count + (count === 1 ? " word" : " words");
  errorMessage.textContent = "";
});

// Check the prompt
checkBtn.addEventListener("click", checkPrompt);

function checkPrompt() {
  const prompt = promptInput.value.trim();

  // Validation: prevent checking an empty prompt
  if (prompt === "") {
    errorMessage.textContent = "⚠️ Please enter a prompt before checking.";
    resultPlaceholder.classList.remove("hidden");
    resultContent.classList.add("hidden");
    return;
  }

  errorMessage.textContent = "";

  // Convert to lowercase for case-insensitive detection
  const lowerPrompt = prompt.toLowerCase();

  let score = 0;
  let detected = [];
  let missing = [];

  // Check all five components
  components.forEach(component => {
    const found = component.keywords.some(keyword =>
      lowerPrompt.includes(keyword.toLowerCase())
    );

    if (found) {
      score += 20;
      detected.push(component.name);
    } else {
      missing.push(component);
    }
  });

  // Display analysis results
  showResults(score, detected, missing);
}

// Display score, rating, progress and results
function showResults(score, detected, missing) {
  resultPlaceholder.classList.add("hidden");
  resultContent.classList.remove("hidden");

  // Display score
  scoreValue.textContent = score;

  // Rating based on score
  if (score === 100) {
    rating.textContent = "Excellent! 🎉";
    scoreMessage.textContent = "Your prompt includes all five components.";
  } else if (score === 80) {
    rating.textContent = "Very Good! 🌟";
    scoreMessage.textContent = "Almost perfect! Just one component is missing.";
  } else if (score === 60) {
    rating.textContent = "Good! 👍";
    scoreMessage.textContent = "Good start! Add a few more details.";
  } else if (score === 40) {
    rating.textContent = "Average 🙂";
    scoreMessage.textContent = "Your prompt needs some improvements.";
  } else {
    rating.textContent = "Needs Improvement 💡";
    scoreMessage.textContent = "Let's add more details to your prompt.";
  }

  // Animate the progress bar
  progressBar.style.width = "0%";

  setTimeout(() => {
    progressBar.style.width = score + "%";
  }, 100);

  progressText.textContent = score + "%";

  // Display detected and missing components
  componentList.innerHTML = "";

  components.forEach(component => {
    const isDetected = detected.includes(component.name);

    const item = document.createElement("div");
    item.className = "component-item " +
      (isDetected ? "detected" : "missing");

    const icon = isDetected ? "✓" : "✕";

    item.innerHTML = `
      <span class="component-icon">${icon}</span>
      <span>${component.name}</span>
      <span>${isDetected ? "+20" : "0"} marks</span>
    `;

    componentList.appendChild(item);
  });

  // Display improvement suggestions
  suggestionList.innerHTML = "";

  if (missing.length === 0) {
    const li = document.createElement("li");
    li.textContent = "Excellent! All five components are detected. Keep writing clear prompts!";
    suggestionList.appendChild(li);
  } else {
    missing.forEach(component => {
      const li = document.createElement("li");
      li.textContent = component.suggestion;
      suggestionList.appendChild(li);
    });
  }
}

// Sample Prompt button
sampleBtn.addEventListener("click", () => {
  promptInput.value = samplePrompt;
  promptInput.dispatchEvent(new Event("input"));
  errorMessage.textContent = "";
  checkPrompt();
});

// Clear button resets everything
clearBtn.addEventListener("click", () => {
  promptInput.value = "";
  wordCount.textContent = "0 words";
  errorMessage.textContent = "";

  scoreValue.textContent = "0";
  rating.textContent = "Needs Improvement";
  scoreMessage.textContent = "Let's make your prompt better!";

  progressBar.style.width = "0%";
  progressText.textContent = "0%";

  componentList.innerHTML = "";
  suggestionList.innerHTML = "";

  resultContent.classList.add("hidden");
  resultPlaceholder.classList.remove("hidden");
});
