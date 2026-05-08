const input = document.getElementById("mainInput"), addBtn = document.getElementById("addBtn"), listEl = document.getElementById("list"), emptyEl = document.getElementById("empty"), totalEl = document.getElementById("totalCount"), doneEl = document.getElementById("doneCount"), clrDone = document.getElementById("clearDoneBtn"), clrAll = document.getElementById("clearAllBtn"), confirmBar = document.getElementById("confirmBar"), confirmYes = document.getElementById("confirmYes"), confirmNo = document.getElementById("confirmNo");
let items = JSON.parse(localStorage.getItem("listo") || "[]");
function save() { localStorage.setItem("listo", JSON.stringify(items)) }
function esc(s) { const d = document.createElement("div"); d.textContent = s; return d.innerHTML }
function render() {
    listEl.innerHTML = "";
    items.forEach((item, i) => {
        const li = document.createElement("li");
        if (item.done) li.classList.add("done");
        li.innerHTML = `<div class="check">${item.done ? "✓" : ""}</div><span class="item-text">${esc(item.text)}</span><button class="del" aria-label="Remove">✕</button>`;
        li.addEventListener("click", e => { if (e.target.closest(".del")) return; items[i].done = !items[i].done; save(); render() });
        li.querySelector(".del").addEventListener("click", e => { e.stopPropagation(); li.style.cssText = "opacity:0;transform:translateX(10px);transition:.18s"; setTimeout(() => { items.splice(i, 1); save(); render() }, 180) });
        listEl.appendChild(li);
    });
    const total = items.length, done = items.filter(x => x.done).length;
    totalEl.textContent = `${total} item${total !== 1 ? "s" : ""}`;
    doneEl.textContent = `${done} done`;
    emptyEl.classList.toggle("show", total === 0);
}
function addItem() { const t = input.value.trim(); if (!t) { input.focus(); return } items.push({ text: t, done: false }); save(); input.value = ""; render(); listEl.lastElementChild?.scrollIntoView({ behavior: "smooth", block: "nearest" }) }
addBtn.addEventListener("click", addItem);
input.addEventListener("keydown", e => { if (e.key === "Enter") addItem() });
clrDone.addEventListener("click", () => { items = items.filter(x => !x.done); save(); render() });
clrAll.addEventListener("click", () => { if (!items.length) return; confirmBar.classList.add("show") });
confirmNo.addEventListener("click", () => { confirmBar.classList.remove("show") });
confirmYes.addEventListener("click", () => { items = []; save(); render(); confirmBar.classList.remove("show") });
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
render();