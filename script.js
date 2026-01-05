const noteArea = document.getElementById("noteArea");


noteArea.value = localStorage.getItem("myNotes") || "";

noteArea.addEventListener("input", () => {
  localStorage.setItem("myNotes", noteArea.value);
});