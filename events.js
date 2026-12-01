//Plays each sound when the individual playbuttons are clicked

for(let i = 1; i <= 5; i++) {
    const sound = "sounds/Sound" + i + ".mp3";
    const playButton = document.getElementById("playSound" + i)

    function playSound() {
    play(sound)
    }

    playButton.addEventListener("click", playSound)
}

//Pauses each sound when the individual pausebuttons are clicked

for(let i = 1; i <= 5; i++) {
    const sound = "sounds/Sound" + i + ".mp3";
    const pauseButton = document.getElementById("pauseSound" + i)

    function pauseSound() {
    pause(sound)
    }

    pauseButton.addEventListener("click", pauseSound)
}

// increases volume of a file when volume up button is pressed

for(let i = 1; i <= 5; i++) {
    const sound = "sounds/Sound" + i + ".mp3";
    const volumeUpButton = document.getElementById("volumeUpSound" + i)

    function turnVolumeUp() {
    volumeUp(sound)
    }

    volumeUpButton.addEventListener("click", turnVolumeUp)
}

// decreases volume of a file when volume down button is pressed

for(let i = 1; i <= 5; i++) {
    const sound = "sounds/Sound" + i + ".mp3";
    const volumeDownButton = document.getElementById("volumeDownSound" + i)

    function turnVolumeDown() {
    volumeDown(sound)
    }

    volumeDownButton.addEventListener("click", turnVolumeDown)
}

// plays all sounds at the same time

const allSounds = ["sounds/Sound1.mp3", "sounds/Sound2.mp3", "sounds/Sound3.mp3", "sounds/Sound4.mp3", "sounds/Sound5.mp3"];
const playAllButton = document.getElementById("playAll");

function playAllSounds(){
    playAll(allSounds)
}

playAllButton.addEventListener("click", playAllSounds);

// Mutes all sounds at the same time

const muteAllButton = document.getElementById("muteAll");

function muteAllSounds(){
    muteAll(allSounds)
}

muteAllButton.addEventListener("click", muteAllSounds);
