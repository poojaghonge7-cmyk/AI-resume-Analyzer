// script.js: connects the web page with the analyzer

const $ = id => document.getElementById(id);   // short helper

// Tell PDF.js where its background "worker" file is
if (window.pdfjsLib) {
  pdfjsLib.GlobalWorkerOptions.workerSrc =
    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
}

let resumeText = "";   // remembers the last resume, so changing the role re-analyzes it

// Fill the role dropdown
Object.keys(ROLES).forEach(role => $("role").add(new Option(role)));

function setStatus(message, isError = false) {
  $("status").textContent = message;
  $("status").className = isError ? "error" : "";
}

// Read every page of the PDF and rebuild its lines
async function extractText(file) {
  const data = await file.arrayBuffer();
  // isEvalSupported: false blocks a known security hole in this PDF.js version
  const pdf = await pdfjsLib.getDocument({ data, isEvalSupported: false }).promise;
  let text = "";
  for (let n = 1; n <= pdf.numPages; n++) {
    const page = await pdf.getPage(n);
    const content = await page.getTextContent();
    let lastY = null, lastEnd = 0;
    for (const item of content.items) {
      if (!item.str) continue;
      const x = item.transform[4], y = item.transform[5];
      if (lastY !== null && Math.abs(y - lastY) > 3) text += "\n";   // new line
      else if (lastY !== null && x - lastEnd > 1.5) text += " ";     // gap between words
      text += item.str;
      lastY = y;
      lastEnd = x + item.width;
    }
    text += "\n";
  }
  return text.trim();
}

async function handleFile(file) {
  if (!file) return;
  // Clear the old result so it is not mistaken for the new file
  resumeText = "";
  $("dashboard").hidden = true;

  if (!file.name.toLowerCase().endsWith(".pdf")) return setStatus("Please choose a PDF file.", true);
  if (file.size > 5 * 1024 * 1024) return setStatus("File is larger than 5 MB.", true);
  if (!window.pdfjsLib) return setStatus("PDF reader did not load. Check your internet and refresh.", true);

  setStatus("Reading your resume...");
  try {
    const text = await extractText(file);
    if (text.length < 50) {
      return setStatus("No text found. This looks like a scanned image. Export your resume as a text PDF.", true);
    }
    resumeText = text;
    showResults();
    setStatus("Analyzed: " + file.name);
  } catch (error) {
    console.error(error);
    setStatus("Could not read this PDF. It may be damaged or password protected.", true);
  }
}

// Creates an element safely. textContent stops resume text from running as code.
function make(tag, text = "", className = "") {
  const element = document.createElement(tag);
  element.textContent = text;
  element.className = className;
  return element;
}

function fillChips(box, items, className, emptyText) {
  box.replaceChildren(...(items.length
    ? items.map(item => make("span", item, className))
    : [make("p", emptyText, "note")]));
}

function showResults() {
  const r = analyzeResume(resumeText, $("role").value, $("jd").value);

  // Score circle
  $("score").textContent = r.score;
  $("ring").style.setProperty("--value", r.score);
  $("verdict").textContent = r.score >= 75 ? "Strong resume" : r.score >= 50 ? "Good start, needs work" : "Needs improvement";

  // Breakdown bars
  $("breakdown").replaceChildren(...r.breakdown.flatMap(part => {
    const row = make("div", "", "row");
    row.append(make("span", part.name), make("span", `${part.got}/${part.max}`));
    const bar = make("div", "", "bar");
    const fill = make("i");
    fill.style.width = (part.got / part.max * 100) + "%";
    bar.append(fill);
    return [row, bar];
  }));

  // Number cards
  $("stats").replaceChildren(...[
    ["Words", r.words], ["Skills", r.skillCount], ["Action verbs", r.verbs.length], ["Measurable results", r.metrics]
  ].map(([label, value]) => {
    const card = make("div", "", "card");
    card.append(make("b", value), make("span", label));
    return card;
  }));

  // Skills by category
  const groups = Object.entries(r.found).flatMap(([category, list]) => {
    const chips = make("div", "", "chips");
    fillChips(chips, list, "chip", "");
    return [make("h3", category), chips];
  });
  $("skills").replaceChildren(...(groups.length ? groups : [make("p", "No known skills found.", "note")]));

  fillChips($("missing"), r.missing, "chip miss", "None. All role keywords found!");

  // Job description match
  $("jdBox").hidden = !r.jd;
  if (r.jd) {
    const known = r.jd.percent !== null;
    $("jdScore").textContent = known ? r.jd.percent + "%" : "not available";
    fillChips($("jdMissing"), r.jd.missing, "chip miss",
      known ? "You match every skill detected." : "No known skills detected in the job description.");
  }

  // Checklist and tips
  $("checks").replaceChildren(...Object.entries({ ...r.contact, ...r.sections })
    .map(([name, ok]) => make("li", name, ok ? "ok" : "")));
  $("tips").replaceChildren(...r.tips.map(tip => make("li", tip)));

  $("rawText").textContent = resumeText;
  $("dashboard").hidden = false;
}

// ---------- Events ----------
$("fileInput").addEventListener("change", event => {
  handleFile(event.target.files[0]);
  event.target.value = "";   // allows choosing the same file again
});

// Drag and drop. preventDefault stops the browser from just opening the PDF.
["dragover", "drop"].forEach(type => window.addEventListener(type, e => e.preventDefault()));
$("dropZone").addEventListener("dragover", () => $("dropZone").classList.add("over"));
$("dropZone").addEventListener("dragleave", () => $("dropZone").classList.remove("over"));
$("dropZone").addEventListener("drop", event => {
  $("dropZone").classList.remove("over");
  handleFile(event.dataTransfer.files[0]);
});

$("role").addEventListener("change", () => resumeText && showResults());
$("jd").addEventListener("input", () => resumeText && showResults());
$("printBtn").addEventListener("click", () => window.print());

$("sampleBtn").addEventListener("click", () => {
  resumeText = `Asha Verma
asha.verma@example.com | +91 98765 43210 | github.com/example
Objective
Computer Engineering student looking for a software internship.
Education
B.Tech Computer Engineering, 2nd year
Skills
C, C++, Python, HTML, CSS, JavaScript, MySQL, Git, Data Structures
Projects
Library Management System: Developed a web app used by 50+ students.
Weather App: Built using JavaScript and a REST API.`;
  showResults();
  setStatus("Showing results for a sample resume.");
});
