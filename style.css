<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>AI Resume Analyzer</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>AI Resume <span>Analyzer</span></h1>
    <p>Upload your resume and get a score, skill analysis and tips. Your file never leaves your computer.</p>
  </header>

  <main>
    <!-- 1. Input area -->
    <section class="card" id="inputCard">
      <label for="role">Target job role</label>
      <select id="role"></select>

      <label for="jd">Job description (optional)</label>
      <textarea id="jd" rows="4" placeholder="Paste a job description to check how well you match it"></textarea>

      <label class="drop" id="dropZone">
        <input type="file" id="fileInput" accept="application/pdf,.pdf">
        <strong>Drop your PDF resume here</strong>
        <span>or click to choose a file (max 5 MB)</span>
      </label>

      <button type="button" class="link" id="sampleBtn">No resume? Try a sample</button>
      <p id="status" role="status"></p>
    </section>

    <!-- 2. Dashboard (hidden until a resume is analyzed) -->
    <section id="dashboard" hidden>
      <div class="grid">
        <div class="card center">
          <h2>Resume score</h2>
          <div class="ring" id="ring"><b id="score">0</b></div>
          <p id="verdict"></p>
        </div>
        <div class="card">
          <h2>Score breakdown</h2>
          <div id="breakdown"></div>
        </div>
      </div>

      <div class="stats" id="stats"></div>

      <div class="grid">
        <div class="card">
          <h2>Skills found</h2>
          <div id="skills"></div>
        </div>
        <div class="card">
          <h2>Missing keywords for this role</h2>
          <div class="chips" id="missing"></div>
          <p class="note">Only add a skill if you really know it.</p>
          <div id="jdBox">
            <h2>Job description match: <span id="jdScore"></span></h2>
            <div class="chips" id="jdMissing"></div>
          </div>
        </div>
      </div>

      <div class="grid">
        <div class="card">
          <h2>Checklist</h2>
          <ul class="checks" id="checks"></ul>
        </div>
        <div class="card">
          <h2>How to improve</h2>
          <ol id="tips"></ol>
        </div>
      </div>

      <details class="card">
        <summary>See extracted text (this is roughly what a computer reads)</summary>
        <pre id="rawText"></pre>
      </details>

      <button type="button" class="btn" id="printBtn">Save report as PDF</button>
    </section>
  </main>

  <!-- PDF.js: Mozilla's library for reading PDF files -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
  <script src="analyzer.js"></script>
  <script src="script.js"></script>
</body>
</html>
