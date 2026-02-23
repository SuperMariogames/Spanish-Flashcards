const customFlashcards = [
    {
    spanish: "",
    english: ""
},
];


document.addEventListener("DOMContentLoaded", () => {
    let currentIndex = 0;
    const customModeButton = document.querySelector(".custom-mode");
    const addWordButton = document.getElementById("add-word-button");
    const customWordInput = document.getElementById("custom-word-input");
    const flashcardElement = document.getElementById("flashcard");
    const backButton = document.querySelector(".back-button");
    const nextButton = document.querySelector(".next-button");
    // const editAllButton = document.getElementById('edit-all-button');
    // const batchEditor = document.getElementById('batch-editor');
    // const batchTbody = document.getElementById('batch-tbody');
    // const batchAddRow = document.getElementById('batch-add-row');
    // const batchSave = document.getElementById('batch-save');
    // const batchCancel = document.getElementById('batch-cancel');
    // const batchDelete = document.getElementById('batch-delete');

    const spanishSide = () => {
        flashcardElement.innerHTML = `
            <div class="spanish">${customFlashcards[currentIndex].spanish}</div>
        `;

        if (customFlashcards.length === 0 || (customFlashcards[currentIndex].spanish === "" && customFlashcards[currentIndex].english === "")) {
            flashcardElement.innerHTML = `<div class="custom-mode-message">No cards available. Add new cards.</div>`;
        }
    };

    const englishSide = () => {
        flashcardElement.innerHTML = `
            <div class="english">${customFlashcards[currentIndex].english
            }</div>
        `;

        if (customFlashcards.length === 0 || (customFlashcards[currentIndex].spanish === "" && customFlashcards[currentIndex].english === "")) {
            flashcardElement.innerHTML = `<div class="custom-mode-message">No cards available. Add new cards.</div>`;
        }
    };
  backButton.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft") {
            currentIndex = (currentIndex - 1 + customFlashcards.length) % customFlashcards.length;
            spanishSide();
        }
    });

    backButton.addEventListener("click", () => {
        currentIndex = (currentIndex - 1 + customFlashcards.length) % customFlashcards.length;
        spanishSide();
    });

      nextButton.addEventListener("keydown", (event) => {
        if (event.key === "ArrowRight") {
            currentIndex = (currentIndex + 1) % customFlashcards.length;
            spanishSide();
        }
    });

    nextButton.addEventListener("click", () => {
        currentIndex = (currentIndex + 1) % customFlashcards.length;
        spanishSide();
    });

    // Keyboard navigation: left/right to change cards, Enter/Space to flip.
    document.addEventListener('keydown', (event) => {
        // ignore when typing in an input or textarea
        const active = document.activeElement;
        if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA')) return;

        if (event.key === 'ArrowLeft') {
            currentIndex = (currentIndex - 1 + customFlashcards.length) % customFlashcards.length;
            flashcardElement.classList.remove('flipped');
            spanishSide();
        } else if (event.key === 'ArrowRight') {
            currentIndex = (currentIndex + 1) % customFlashcards.length;
            flashcardElement.classList.remove('flipped');
            spanishSide();
        } else if (event.key === 'Enter' || event.key === ' ') {
            // toggle flip
            event.preventDefault();
            if (flashcardElement.classList.contains('flipped')) {
                flashcardElement.classList.remove('flipped');
                spanishSide();
            } else {
                flashcardElement.classList.add('flipped');
                englishSide();
            }
        }
    });

    spanishSide();


    flashcardElement.addEventListener("click", () => {
        if (flashcardElement.classList.contains("flipped")) {
            englishSide();
        } else {
            spanishSide();
        }
    });


    addWordButton.addEventListener("click", () => {
        const newSpanishWord = customWordInput.value.trim();
        if (!newSpanishWord) return;

        // case-insensitive duplicate check against existing spanish entries
        const existsSpanish = customFlashcards.some(card => card.spanish.trim().toLowerCase() === newSpanishWord.toLowerCase());
        if (existsSpanish) {
            alert(`"${newSpanishWord}" is already in your flashcards.`);
            customWordInput.value = "";
            return;
        }

        // ask for English translation and require a non-empty answer
        const newEnglish = (prompt(`Enter the English translation for "${newSpanishWord}":`) || "").trim();
        if (!newEnglish) {
            alert("English translation is required to add a new card.");
            return;
        }

        // optional: prevent duplicate English translations
        // const existsEnglish = customFlashcards.some(card => card.english.trim().toLowerCase() === newEnglish.toLowerCase());
        // if (existsEnglish) {
        //     alert(`The translation "${newEnglish}" is already used for another card.`);
        //     customWordInput.value = "";
        //     return;
        // }

        // add new card
        customFlashcards.push({
            spanish: newSpanishWord,
            english: newEnglish
        });

        customWordInput.value = "";
        // show the added card immediately
        currentIndex = customFlashcards.length - 1;
        flashcardElement.textContent = `${newSpanishWord} added to custom words!`;
        setTimeout(() => spanishSide(), 800); // briefly show message, then restore card
    });

    customWordInput.style.display = "none";
    addWordButton.style.display = "none";

    customModeButton.addEventListener("click", () => {
        if (customModeButton.classList.contains("custom-mode-active")) {
            customWordInput.style.display = "inline-block";
            addWordButton.style.display = "inline-block";
            customModeButton.textContent = "Exit Custom Mode";
            flashcardElement.innerHTML = `<div class="custom-mode-message">Custom Mode Active. Add your own words!</div>`
            setTimeout(() => spanishSide(), 1500); // show message briefly, then show first card
        } else {
            customWordInput.style.display = "none";
            addWordButton.style.display = "none";
            customModeButton.textContent = "Custom Mode";
            flashcardElement.innerHTML = `<div class="spanish">${customFlashcards[currentIndex].spanish}</div>`;
            flashcardElement.innerHTML = `<div class="custom-mode-message">Custom Mode Exited</div>`
            setTimeout(() => spanishSide(), 1500); // show message briefly, then show first card
        }
    });

    // function renderBatchRows(data) {
    //     batchTbody.innerHTML = '';
    //     data.forEach((card, idx) => {
    //         const tr = document.createElement('tr');
    //         tr.innerHTML = `
    //             <td><input type="text" class="batch-spanish" value="${card.spanish.replace(/"/g,'&quot;')}"></td>
    //             <td><input type="text" class="batch-english" value="${card.english.replace(/"/g,'&quot;')}"></td>
    //             <td><button class="batch-remove">Remove</button></td>
    //         `;
    //         batchTbody.appendChild(tr);
    //     });
    // }

    // batchDelete.addEventListener('click', () => {
    //     if (!confirm('Are you sure you want to delete all flashcards? This cannot be undone.')) return;
    //     customFlashcards.length = 0;
    //     // clear UI
    //     batchTbody.innerHTML = '';
    //     batchEditor.style.display = 'none';
    //     document.querySelector('.controls').style.display = '';
    //     flashcardElement.innerHTML = `<div class="custom-mode-message">No cards available. Add new cards.</div>`;
    //     currentIndex = 0;
    // });

    // editAllButton.addEventListener('click', () => {
    //     renderBatchRows(customFlashcards);
    //     batchEditor.style.display = 'block';
    //     // hide controls while editing
    //     document.querySelector('.controls').style.display = 'none';
    // });

    // batchAddRow.addEventListener('click', () => {
    //     customFlashcards.push({spanish: '', english: ''});
    //     renderBatchRows(customFlashcards);
    // });

    // batchTbody.addEventListener('click', (e) => {
    //     if (e.target.classList.contains('batch-remove')) {
    //         const row = e.target.closest('tr');
    //         const index = Array.from(batchTbody.children).indexOf(row);
    //         customFlashcards.splice(index, 1);
    //         renderBatchRows(customFlashcards);
    //     }
    // });

    // batchCancel.addEventListener('click', () => {
    //     batchEditor.style.display = 'none';
    //     document.querySelector('.controls').style.display = '';
    // });

    // batchSave.addEventListener('click', () => {
    //     // read rows back into customFlashcards
    //     const rows = Array.from(batchTbody.children);
    //     const newCards = rows.map(row => {
    //         const s = row.querySelector('.batch-spanish').value.trim();
    //         const e = row.querySelector('.batch-english').value.trim();
    //         return {spanish: s, english: e};
    //     }).filter(card => card.spanish !== '' || card.english !== '');

    //     if (newCards.length === 0) {
    //         alert('Please add at least one card.');
    //         return;
    //     }

    //     // replace customFlashcards with new list
    //     customFlashcards.length = 0;
    //     newCards.forEach(c => customFlashcards.push(c));

    //     batchEditor.style.display = 'none';
    //     document.querySelector('.controls').style.display = '';

    //     currentIndex = 0;
    //     spanishSide();
    // });

    // file input (use the input already in index.html)
const fileInput = document.querySelector('input[type="file"]');

// simple CSV parser supporting quoted fields and commas inside quotes
function parseCSV(text) {
  const lines = text.split(/\r?\n/).map(l => l.trim()).filter(l => l.length);
  const rows = lines.map(line => {
    // split on commas not inside quotes
    const cols = line.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/).map(c => {
      c = c.trim();
      if (c.startsWith('"') && c.endsWith('"')) {
        c = c.slice(1, -1).replace(/""/g, '"'); // unescape quotes
      }
      return c;
    });
    return cols;
  });
  // If first row looks like a header (contains 'spanish' or 'english'), drop it
  const firstRow = rows[0] || [];
  if (firstRow.some(col => /spanish/i.test(col) || /english/i.test(col))) {
    rows.shift();
  }
  return rows.map(r => ({ spanish: r[0] ? r[0].trim() : '', english: r[1] ? r[1].trim() : '' }));
}

if (fileInput) {
  // prevent page submit if file inside a <form>
  fileInput.closest('form')?.addEventListener('submit', e => e.preventDefault());

  fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!/\.csv$/i.test(file.name)) {
      if (!confirm('Selected file is not .csv. Continue?')) return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const rows = parseCSV(String(reader.result));
        // filter out completely empty rows
        const cards = rows.filter(r => r.spanish || r.english);
        if (cards.length === 0) {
          alert('No valid rows found in the CSV.');
          return;
        }
        // replace current flashcards
        customFlashcards.length = 0;
        cards.forEach(c => customFlashcards.push(c));

        // update UI
        currentIndex = 0;
        spanishSide();
        alert(`Imported ${cards.length} card(s).`);
      } catch (err) {
        console.error(err);
        alert('Failed to parse CSV.');
      }
    };
    reader.onerror = () => {
      alert('Failed to read file.');
    };
    reader.readAsText(file);
  });
}
});