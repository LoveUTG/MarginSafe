const exchangeEl = document.getElementById("exchange");
const modeEl = document.getElementById("mode");
const saveBtn = document.getElementById("save");

saveBtn.addEventListener("click", async () => {
  const exchange = exchangeEl.value;
  const mode = modeEl.value;
  await chrome.storage.sync.set({ exchange, mode });
  saveBtn.textContent = "Saved";
  setTimeout(() => (saveBtn.textContent = "Save"), 800);
});

chrome.storage.sync.get(["exchange", "mode"], (data) => {
  if (data.exchange) exchangeEl.value = data.exchange;
  if (data.mode) modeEl.value = data.mode;
});
