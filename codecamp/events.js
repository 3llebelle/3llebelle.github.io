//Plays each sound when the individual playbuttons are clicked

for(let i = 1; i <= 5; i++) {
    const sound = "sounds/Sound" + i + ".wav";
    const playButton = document.getElementById("playSound" + i)

    function playSound() {
    play(sound)
    }

    playButton.addEventListener("click", playSound)
}

//Pauses each sound when the individual pausebuttons are clicked

for(let i = 1; i <= 5; i++) {
    const sound = "sounds/Sound" + i + ".wav";
    const pauseButton = document.getElementById("pauseSound" + i)

    function pauseSound() {
    pause(sound)
    }

    pauseButton.addEventListener("click", pauseSound)
}

// increases volume of a file when volume up button is pressed

for(let i = 1; i <= 5; i++) {
    const sound = "sounds/Sound" + i + ".wav";
    const volumeUpButton = document.getElementById("volumeUpSound" + i)

    function turnVolumeUp() {
    volumeUp(sound)
    }

    volumeUpButton.addEventListener("click", turnVolumeUp)
}

// decreases volume of a file when volume down button is pressed

for(let i = 1; i <= 5; i++) {
    const sound = "sounds/Sound" + i + ".wav";
    const volumeDownButton = document.getElementById("volumeDownSound" + i)

    function turnVolumeDown() {
    volumeDown(sound)
    }

    volumeDownButton.addEventListener("click", turnVolumeDown)
}

// plays all sounds at the same time

const allSounds = ["sounds/Sound1.wav", "sounds/Sound2.wav", "sounds/Sound3.wav", "sounds/Sound4.wav", "sounds/Sound5.wav"];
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
