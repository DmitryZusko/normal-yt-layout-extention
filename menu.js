document.addEventListener("DOMContentLoaded", () => {
    const itemsRange = document.getElementById("itemsRange");
    const itemsInput = document.getElementById("itemsInput");

    // Load saved value
    chrome.storage.sync.get("itemsPerRow", (result) => {
        const value = result.itemsPerRow || 4;
        updateUI(value);
    });

    // Sync slider to input
    itemsRange.addEventListener("input", (e) => {
        const value = e.target.value;
        updateUI(value);
        saveSetting(value);
    });

    // Sync input to slider
    itemsInput.addEventListener("input", (e) => {
        let value = parseInt(e.target.value);
        
        // Basic validation
        if (isNaN(value)) return;
        if (value < 1) value = 1;
        if (value > 20) value = 20;

        updateUI(value);
        saveSetting(value);
    });

    function updateUI(value) {
        itemsRange.value = value;
        itemsInput.value = value;
    }

    function saveSetting(value) {
        chrome.storage.sync.set({ itemsPerRow: parseInt(value) });
    }
});
