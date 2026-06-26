// Load notes when page opens
loadNotes();

// Add Note
function addNote() {

    const date = document.getElementById("date").value;
    const note = document.getElementById("note").value.trim();

    if (date === "" || note === "") {
        alert("Please fill all fields!");
        return;
    }

    fetch("/add-note", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ date, note })
    })
    .then(res => res.json())
    .then(() => {

        alert("✅ Note Added Successfully");

        document.getElementById("date").value = "";
        document.getElementById("note").value = "";

        loadNotes();

    })
    .catch(err => {
        console.log(err);
        alert("Something went wrong!");
    });

}

// Load Notes
function loadNotes() {

    fetch("/notes")
    .then(res => res.json())
    .then(data => {
        showNotes(data);
    });

}

// Display Notes
function showNotes(data) {

    let output = "";

    if (data.length === 0) {

        output = `
        <div class="card">
            <h3>No Notes Found</h3>
            <p>Add your first note.</p>
        </div>
        `;

    } else {

        data.forEach(n => {

            output += `
            <div class="card">

                <h3>📅 ${n.date}</h3>

                <p>${n.note}</p>

                <button onclick="deleteNote(${n.id})">
                    🗑 Delete
                </button>

            </div>
            `;

        });

    }

    document.getElementById("notes").innerHTML = output;

}

// Delete Note
function deleteNote(id) {

    const check = confirm("Are you sure you want to delete this note?");

    if (!check) return;

    fetch("/delete/" + id, {
        method: "DELETE"
    })
    .then(() => {

        alert("🗑 Note Deleted");

        loadNotes();

    });

}

// Filter Notes
function filterNotes() {

    const selectedDate = document.getElementById("filterDate").value;

    fetch("/notes")
    .then(res => res.json())
    .then(data => {

        if (selectedDate === "") {
            showNotes(data);
            return;
        }

        const filtered = data.filter(n => n.date === selectedDate);

        showNotes(filtered);

    });

}

// Show All Notes
function showAllNotes() {

    document.getElementById("filterDate").value = "";

    loadNotes();

}