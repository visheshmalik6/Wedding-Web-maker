// ✅ GET USER DATA
const data = JSON.parse(localStorage.getItem("weddingData")) || {};
const bg = localStorage.getItem("selectedBG") || "";

// ✅ BUILD HTML
const userHTML = `
<div style="
    text-align:center;
    padding:40px;
    background:url('${bg}');
    background-size:cover;
    background-position:center;
    min-height:400px;
">
    <h1 class="font-vibe" style="font-size:48px; color:#d4af37;">
        ${data.partner1 || "Partner 1"} & ${data.partner2 || "Partner 2"}
    </h1>

    <p style="font-size:20px;">Wedding Date: ${data.date || ""}</p>
    <p style="font-size:18px;">Venue: ${data.venue || ""}</p>
    <p style="white-space:pre-wrap;">${data.address || ""}</p>
    <p style="margin-top:20px;">RSVP by: ${data.rsvpDate || ""}</p>
    <p>Contact: ${data.email || ""}</p>
</div>
`;

// ✅ CSS
const userCSS = `
body { 
    background: #fff8e7; 
    font-family: 'Poppins', sans-serif;
}
h1 { color: #d4af37; }
`;

// ✅ JS
const userJS = `console.log("Wedding Page Loaded");`;

// ✅ Final Website Code (escaped for preview)
const finalCode = `
<!-- HTML -->
${userHTML}

<!-- CSS -->
<style>
${userCSS}
</style>

<!-- JS -->
<script>
${userJS}
</script>
`;

// ✅ Inject Code into Viewer
document.getElementById("generatedCode").textContent = finalCode;
if (window.Prism) Prism.highlightAll();

// ✅ Render Website Preview in iframe
const iframe = document.getElementById("previewFrame");
const doc = iframe.contentDocument || iframe.contentWindow.document;

doc.open();
doc.write(`
<!DOCTYPE html>
<html>
<head>
<style>${userCSS}</style>
</head>
<body>
${userHTML}
<script>${userJS}</script>
</body>
</html>
`);
doc.close();

// ✅ Copy Button
document.getElementById("copyCode").addEventListener("click", () => {
    navigator.clipboard.writeText(finalCode);
    alert("Copied!");
});
