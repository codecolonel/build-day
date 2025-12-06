
const sounds = [
    { name: 'Dog 🐶', file: 'dog.ogg' },
    { name: 'Clap 👏', file: 'clap.ogg' },
    { name: 'Pop 💥', file: 'pop.ogg' },
    { name: 'Laugh 😂', file: 'Giggle.ogg' }
];


const grid = document.getElementById('sound-grid');
const volumeSlider = document.getElementById('volume');
const muteCheckbox = document.getElementById('mute');


sounds.forEach(sound => {
    const btn = document.createElement('button');
    btn.innerText = sound.name;
    

    btn.addEventListener('click', () => {
        playSound(sound.file);
    });

    grid.appendChild(btn);
});


function playSound(fileName) {
    
    const audio = new Audio(fileName);
    
    
    if (muteCheckbox.checked) {
        audio.volume = 0;
    } else {
        audio.volume = volumeSlider.value;
    }

    
    audio.play();
}