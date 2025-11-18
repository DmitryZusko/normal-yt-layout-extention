(() => {
    const _defaultLayoutValue = 4;
    let _gridElement = null;

    function getGridElement() {
        if(!_gridElement) {
            _gridElement = document.querySelector("ytd-rich-grid-renderer");
        }
        return _gridElement;
    }

    function updateLayout(itemsPerRow) {
        if (!itemsPerRow) return;
        _currentValue = itemsPerRow;
        applyToGrid();
    }

    function applyToGrid() {
        const gridEl = getGridElement();
        if (!gridEl) {
            return;
        }
        const current = gridEl.style.getPropertyValue("--ytd-rich-grid-items-per-row");
        if (current !== String(_currentValue)) {
            gridEl.style.setProperty("--ytd-rich-grid-items-per-row", _currentValue);
        }
    }

    // Observer to handle dynamic content loading (SPA navigation, initial load)
    const observer = new MutationObserver(() => {
        applyToGrid();
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });

    // Initialize
    chrome.storage.sync.get("itemsPerRow", (result) => {
        const value = result.itemsPerRow || _defaultLayoutValue;
        updateLayout(value);
    });

    // Listen for changes
    chrome.storage.onChanged.addListener((changes, namespace) => {
        if (namespace === "sync" && changes.itemsPerRow) {
            updateLayout(changes.itemsPerRow.newValue);
        }
    });
})();
