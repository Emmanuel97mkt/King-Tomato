(function() {
  'use strict';
  
  const DB_NAME = 'KingTomatoPanelDB';
  const STORE_NAME = 'images';
  
  function applyOverrides() {
    if (!window.indexedDB) return;

    try {
      const request = indexedDB.open(DB_NAME);
      
      request.onerror = function() {
        // Silently fail if DB cannot be opened
      };
      
      request.onsuccess = function(event) {
        const db = event.target.result;
        
        // Check if the store exists before trying to open a transaction
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.close();
          return;
        }

        try {
          const transaction = db.transaction([STORE_NAME], 'readonly');
          const objectStore = transaction.objectStore(STORE_NAME);
          
          const elements = document.querySelectorAll('[data-panel-id]');
          
          // Group elements by panel ID to avoid redundant DB reads
          const elementsById = {};
          elements.forEach(el => {
            const id = el.getAttribute('data-panel-id');
            if (!elementsById[id]) {
              elementsById[id] = [];
            }
            elementsById[id].push(el);
          });
          
          Object.keys(elementsById).forEach(id => {
            const getRequest = objectStore.get(id);
            
            getRequest.onsuccess = function() {
              if (getRequest.result && getRequest.result.blob) {
                const url = URL.createObjectURL(getRequest.result.blob);
                
                elementsById[id].forEach(el => {
                  if (el.tagName.toLowerCase() === 'img') {
                    el.src = url;
                    // Also update srcset if it exists so it doesn't override src
                    if (el.hasAttribute('srcset')) {
                      el.setAttribute('srcset', url);
                    }
                  } else if (el.tagName.toLowerCase() === 'video' || el.tagName.toLowerCase() === 'source') {
                    el.src = url;
                    // For video, we should trigger a load to ensure the new source is used
                    if (el.tagName.toLowerCase() === 'video') {
                      el.load();
                    } else if (el.tagName.toLowerCase() === 'source' && el.parentElement && el.parentElement.tagName.toLowerCase() === 'video') {
                      el.parentElement.load();
                    }
                  }
                });
              }
            };
          });
        } catch (e) {
          // Silently fail on transaction errors
        }
      };
    } catch (e) {
      // Silently fail
    }
  }
  
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyOverrides);
  } else {
    applyOverrides();
  }
})();
