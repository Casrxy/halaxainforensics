// JS reserved for future interactivity if needed
document.getElementById("menu-toggle").addEventListener("click", function () {
  document.getElementById("nav-links").classList.toggle("show");
});

function downloadFile(e) {
    e.preventDefault();
    const link = document.createElement('a');
    link.href = "Resources/RIDDLE.mp4";
    link.download = "RIDDLE.mp4"; // Force download filename
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}