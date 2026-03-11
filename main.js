function changeColor(color) {

    const div = document.getElementById("MyId");
    const paragraphs = div.querySelectorAll(".parag");

    for (let i = 0; i < paragraphs.length; i++) {
       paragraphs[i].classList.remove("red", "blue", "green");
        paragraphs[i].classList.add(color);
    }

}



  function toggleTheme() {
        const body = document.body;
        body.classList.toggle("dark-theme");
        body.classList.toggle("light-theme");
    }



    function toggleDiv() {
    const div = document.getElementById("myDiv");
    div.classList.toggle("hidden"); 
}



const tabTexts = ["FIRST TAB", "SECOND TAB", "THIRD TAB"];

function showTab(index) {
    document.getElementById('display').innerText = tabTexts[index];
    const buttons = document.getElementsByClassName('tab-btn');
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove('active');
    }
    buttons[index].classList.add('active');
}





document.addEventListener('DOMContentLoaded', function() {
    const objectList = document.getElementById('objectList');
    if (objectList) { 
        const items = objectList.getElementsByTagName('li');
        for (let i = 0; i < items.length; i++) {
            items[i].onclick = function() {
                this.classList.toggle('selected');
            };
        }
    }
});