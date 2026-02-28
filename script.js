function addCloseButtons() {
    var myNodelist = document.getElementsByTagName("LI");
    for (var i = 0; i < myNodelist.length; i++) {
        var span = document.createElement("SPAN");
        var txt = document.createTextNode("\u00D7");
        span.className = "close";
        span.onclick = function() { this.parentElement.style.display = "none"; };
        myNodelist[i].appendChild(span);
    }
}

// Toggle checked
var list = document.querySelector('ul');
list.addEventListener('click', function(ev) {
    if (ev.target.tagName === 'LI') ev.target.classList.toggle('checked');
}, false);

// New element with date/time
function newElement() {
    var li = document.createElement("li");
    var inputValue = document.getElementById("taskInput").value;
    var dateTime = document.getElementById("dateTimeInput").value;
    if (inputValue === '') return alert("Write a task!");
    li.textContent = inputValue + (dateTime ? ' (' + dateTime + ')' : '');
    document.getElementById("myUL").appendChild(li);
    document.getElementById("taskInput").value = "";
    document.getElementById("dateTimeInput").value = "";
    addCloseButtons();

    // Edit on double-click
    li.ondblclick = function() {
        var newText = prompt("Edit task:", this.textContent);
        if (newText) this.textContent = newText;
    };
}

// Init
addCloseButtons();