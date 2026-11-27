"use strict";

// Pairwise DAGR objective. This is an explanatory illustration, not measured data.
const tauInput = document.getElementById("tau");
const distanceInput = document.getElementById("distance");
const chartX = d => 52 + d * 213;
const chartY = loss => 274 - loss * 62.5;
function curvePath(tau) {
  return Array.from({length: 121}, (_, i) => {
    const distance = i / 60;
    return `${i === 0 ? "M" : "L"}${chartX(distance).toFixed(2)},${chartY(Math.max(distance - tau, 0) ** 2).toFixed(2)}`;
  }).join(" ");
}
function updateAgreement() {
  const tau = Number(tauInput.value);
  const distance = Number(distanceInput.value);
  const excess = Math.max(distance - tau, 0);
  const loss = excess ** 2;
  document.getElementById("tau-value").value = tau.toFixed(2);
  document.getElementById("distance-value").value = distance.toFixed(2);
  tauInput.setAttribute("aria-valuetext", `${tau.toFixed(2)} normalized distance units`);
  distanceInput.setAttribute("aria-valuetext", `${distance.toFixed(2)} normalized distance units`);
  document.getElementById("bounded-curve").setAttribute("d", curvePath(tau));
  document.getElementById("inactive-zone").setAttribute("width", tau * 213);
  document.getElementById("tau-line").setAttribute("d", `M${chartX(tau)} 24V274`);
  document.getElementById("tau-chart-label").setAttribute("x", Math.min(chartX(tau) + 8, 480));
  document.getElementById("distance-line").setAttribute("d", `M${chartX(distance)} ${chartY(loss)}V274`);
  document.getElementById("loss-point").setAttribute("cx", chartX(distance));
  document.getElementById("loss-point").setAttribute("cy", chartY(loss));
  document.getElementById("loss-value").textContent = loss.toFixed(4);
  document.getElementById("gradient-value").textContent = (2 * excess).toFixed(2);
  document.getElementById("agreement-state").textContent = excess === 0 ? "Zero agreement gradient" : "Agreement active";
  document.getElementById("chart-desc").textContent = `Bounded agreement with radius ${tau.toFixed(2)}. At paired distance ${distance.toFixed(2)}, the agreement loss is ${loss.toFixed(4)} and its distance derivative is ${(2 * excess).toFixed(2)}. The shaded region has zero agreement gradient.`;
}
document.getElementById("exact-curve").setAttribute("d", curvePath(0));
tauInput.addEventListener("input", updateAgreement);
distanceInput.addEventListener("input", updateAgreement);
updateAgreement();

const filters = document.querySelectorAll("[data-filter]");
const resultRows = document.querySelectorAll("[data-task]");
filters.forEach(button => button.addEventListener("click", () => {
  const filter = button.dataset.filter;
  let visible = 0;
  filters.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
  resultRows.forEach(row => {
    row.hidden = filter !== "all" && row.dataset.task !== filter;
    if (!row.hidden) visible++;
  });
  document.getElementById("results-status").textContent = filter === "all" ? `Showing all ${visible} comparisons.` : `Showing ${visible} ${filter} ${visible === 1 ? "comparison" : "comparisons"}.`;
}));

const copyButton = document.getElementById("copy-citation");
let copyTimer;
copyButton.addEventListener("click", async () => {
  const citation = document.getElementById("bibtex").textContent;
  try {
    if (!navigator.clipboard || !window.isSecureContext) throw new Error("Clipboard unavailable");
    await navigator.clipboard.writeText(citation);
    copyButton.textContent = "Copied!";
    document.getElementById("copy-status").textContent = "Citation copied to clipboard.";
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(document.getElementById("bibtex"));
    selection.removeAllRanges();
    selection.addRange(range);
    copyButton.textContent = "Text selected";
    document.getElementById("copy-status").textContent = "Citation selected. Use your keyboard to copy, or download the BibTeX file.";
  }
  clearTimeout(copyTimer);
  copyTimer = setTimeout(() => { copyButton.textContent = "Copy citation"; }, 3000);
});

const figureDialog = document.getElementById("figure-dialog");
let figureTrigger;
document.querySelectorAll(".zoomable").forEach(link => link.addEventListener("click", event => {
  if (typeof figureDialog.showModal !== "function") return;
  event.preventDefault();
  figureTrigger = link;
  document.getElementById("enlarged-figure").src = link.href;
  document.getElementById("enlarged-figure").alt = link.querySelector("img").alt;
  document.getElementById("enlarged-caption").textContent = link.dataset.caption;
  figureDialog.showModal();
  document.body.style.overflow = "hidden";
}));
document.getElementById("close-figure").addEventListener("click", () => figureDialog.close());
figureDialog.addEventListener("click", event => {
  const box = figureDialog.getBoundingClientRect();
  if (event.target === figureDialog && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)) figureDialog.close();
});
figureDialog.addEventListener("close", () => {
  document.body.style.overflow = "";
  if (figureTrigger) figureTrigger.focus({preventScroll: true});
});
