// DOM Elements
const noteInput = document.getElementById('noteInput');
const addBtn = document.getElementById('addBtn');
const notesContainer = document.getElementById('notesContainer');
const errorMsg = document.getElementById('errorMsg');

// State variables
let notes = JSON.parse(localStorage.getItem('notes')) || []; // Load from storage or empty array
let isEditing = false;
let currentEditId = null;

// Initial Render
renderNotes();

// Event Listener for Add/Update Button
addBtn.addEventListener('click', () => {
    const text = noteInput.value.trim();

    // Error Handling: Empty Input
    if (text === "") {
        errorMsg.style.display = 'block';
        return;
    }

    errorMsg.style.display = 'none';

    if (isEditing) {
        // Logic for Updating an existing note
        updateNote(text);
    } else {
        // Logic for Creating a new note
        createNote(text);
    }

    // Reset Input
    noteInput.value = "";
});

// Function to Create a Note
function createNote(text) {
    const newNote = {
        id: Date.now(), // Unique ID based on timestamp
        content: text
    };

    notes.push(newNote);
    saveAndRender();
}

// Function to Update a Note
function updateNote(text) {
    // Find the note with the current ID and update content
    notes = notes.map(note => {
        if (note.id === currentEditId) {
            return { ...note, content: text };
        }
        return note;
    });

    // Reset UI back to "Add" mode
    isEditing = false;
    currentEditId = null;
    addBtn.innerText = "Add Note";
    addBtn.style.backgroundColor = "#6c5ce7";

    saveAndRender();
}

// Function to Delete a Note
function deleteNote(id) {
    const confirmDelete = confirm("Are you sure you want to delete this note?");
    if (confirmDelete) {
        notes = notes.filter(note => note.id !== id);
        saveAndRender();
    }
}

// Function to Prepare Edit Mode
function editNote(id) {
    const noteToEdit = notes.find(note => note.id === id);

    if (noteToEdit) {
        // Populate input with existing text
        noteInput.value = noteToEdit.content;
        noteInput.focus();

        // Change state to Editing
        isEditing = true;
        currentEditId = id;

        // Change button visual
        addBtn.innerText = "Update Note";
        addBtn.style.backgroundColor = "#2ecc71"; // Green for update
    }
}

// Function to Save to LocalStorage and Refresh UI
function saveAndRender() {
    localStorage.setItem('notes', JSON.stringify(notes));
    renderNotes();
}

// Function to Render Notes to HTML
function renderNotes() {
    notesContainer.innerHTML = ""; // Clear current display

    notes.forEach(note => {
        // Create Card Element
        const noteCard = document.createElement('div');
        noteCard.classList.add('note-card');

        noteCard.innerHTML = `
            <div class="note-content">${note.content}</div>
            <div class="note-actions">
                <button class="edit-btn" onclick="editNote(${note.id})">Edit</button>
                <button class="delete-btn" onclick="deleteNote(${note.id})">Delete</button>
            </div>
        `;

        notesContainer.appendChild(noteCard);
    });
}
