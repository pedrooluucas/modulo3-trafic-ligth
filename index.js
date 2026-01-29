function changeTrafficLight() {
    const green = document.getElementById("green");
    const yellow = document.getElementById("yellow");
    const red = document.getElementById("red");

    if (green.className === "light green-light") {
        green.className = "light light-off";
        yellow.className = "light yellow-light";
    }
    else if (yellow.className === "light yellow-light") {
        yellow.className = "light light-off";
        red.className = "light red-light";
    }
    else if (red.className === "light red-light") {
        red.className = "light light-off";
        green.className = "light green-light";
    }
    else {
        green.className = "light green-light";
    }
}
