//I missed out on points in the last lab work because of a deficiency in the js, so I tried to make up for that in this project.
let fontSlider = document.getElementById("fontSize");
let fontValue = document.getElementById("fontValue");
let bgSelect = document.getElementById("backgroundSelect");


window.addEventListener("load", function() {

     let savedColor = localStorage.getItem("bgColor");
    if (savedColor) {
        document.body.style.backgroundColor = savedColor;
        if (bgSelect) bgSelect.value = savedColor;
    }

   
    let savedFont = localStorage.getItem("fontSize");
     if (savedFont) {
        document.body.style.fontSize = savedFont + "px";
        if (fontValue) fontValue.textContent = savedFont;
        if (fontSlider) fontSlider.value = savedFont;
    }
});


if (fontSlider) {
    fontSlider.addEventListener("input", function() {
        let size = fontSlider.value;
        fontValue.textContent = size;
         document.body.style.fontSize = size + "px";
        localStorage.setItem("fontSize", size);
    });
}


if (bgSelect) {
    bgSelect.addEventListener("change", function() {
         let color = bgSelect.value;
        document.body.style.backgroundColor = color;
         localStorage.setItem("bgColor", color);
    });
}
