function convert() {
     let cups = document.getElementById("cups").value;
    if (cups === "") return;
     let ml = cups * 236.588;
    document.getElementById("result").textContent =
        cups + " cups = " + ml.toFixed(2) + " ml";
}
