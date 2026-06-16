let note = document.getElementById("note");

let count = document.getElementById("count");

let clearBtn = document.getElementById("clearBtn");

let savedNote = localStorage.getItem("scratchpad_text");

function update() {
    let textLength = note.value.length;

    count.textContent = textLength + " characters"
}

if (savedNote !== null) {
    note.value = savedNote;
    count.textContent = savedNote.length + " characters";
}

note.addEventListener('input', function type() {
localStorage.setItem("scratchpad_text", note.value);
update()
})

clearBtn.addEventListener('click',cleard );

function cleard() {
    note.value = "";
    localStorage.removeItem("scratchpad_text");
    count.textContent = 0 + " character";
    console.log("hi");
}