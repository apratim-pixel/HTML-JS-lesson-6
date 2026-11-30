function changeWater() {
    document.getElementById("aquarium").style.backgroundColor =
        "mediumpurple";

    document.getElementById("message").textContent =
        "The water changed color!";
}

function resizeFish() {
    document.getElementById("fish").style.transform =
        "scale(1.4";

    document.getElementById("message").textContent =
        "The fish is growing!";    
}

function rotateFish() {
    document.getElementById("fish").style.transform =
        "rotate(25deg)";

    document.getElementById("message").textContent =
        "Your fish is turning!";
}

function showCreature() {
    document.getElementById("octopus").style.display =
        "inline";

    document.getElementById("message").textContent =
        "Surprise! You found an octopus!";
}

function hideCreature() {
    document.getElementById("octopus").style.display =
        "none";

    document.getElementById("message").textContent =
        "The octopus is hiding!";
}