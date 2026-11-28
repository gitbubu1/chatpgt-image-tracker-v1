const addBtn = document.getElementById("addBtn");
const removeBtn = document.getElementById("removeBtn");
const resetBtn = document.getElementById("resetBtn");
const saveQuotaBtn = document.getElementById("saveQuotaBtn");

const quotaInput = document.getElementById("quotaInput");
const usageText = document.getElementById("usageText");
const usedCount = document.getElementById("usedCount");
const remainingCount = document.getElementById("remainingCount");
const progressBar = document.getElementById("progressBar");

let usage = 0;
let quota = 20;

async function loadData() {
  const data = await chrome.storage.local.get(["usage", "quota"]);

  usage = data.usage ?? 0;
  quota = data.quota ?? 20;

  quotaInput.value = quota;
  updateUI();
}

async function saveData() {
  await chrome.storage.local.set({
    usage,
    quota
  });
}

function updateUI() {
  const remaining = Math.max(quota - usage, 0);
  const percentage = Math.min((usage / quota) * 100, 100);

  usageText.textContent = `${usage} / ${quota}`;
  usedCount.textContent = usage;
  remainingCount.textContent = remaining;

  progressBar.style.width = `${percentage}%`;

  if (percentage >= 100) {
    progressBar.style.background = "#f87171";
  } else if (percentage >= 75) {
    progressBar.style.background = "#fbbf24";
  } else {
    progressBar.style.background = "#4ade80";
  }
}

addBtn.addEventListener("click", async () => {
  usage++;
  await saveData();
  updateUI();
});

removeBtn.addEventListener("click", async () => {
  usage = Math.max(0, usage - 1);
  await saveData();
  updateUI();
});

saveQuotaBtn.addEventListener("click", async () => {
  const newQuota = Number(quotaInput.value);

  if (!Number.isInteger(newQuota) || newQuota < 1) {
    alert("Please enter a valid quota greater than zero.");
    return;
  }

  quota = newQuota;
  await saveData();
  updateUI();
});

resetBtn.addEventListener("click", async () => {
  if (confirm("Reset your image usage counter?")) {
    usage = 0;
    await saveData();
    updateUI();
  }
});

loadData();