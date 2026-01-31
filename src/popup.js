const slInput = document.getElementById("slPercent");
const saveBtn = document.getElementById("save");

saveBtn.addEventListener("click", async () => {
  const value = Number(slInput.value || 0);
  await chrome.storage.sync.set({ stopLossPercent: value });
  saveBtn.textContent = "Saved";
  setTimeout(() => (saveBtn.textContent = "Save"), 800);
});

chrome.storage.sync.get(["stopLossPercent"], (data) => {
  if (typeof data.stopLossPercent === "number") {
    slInput.value = data.stopLossPercent;
  }
});
