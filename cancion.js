let sound = new Audio('./sonido/especial.mp3');

playBtn.addEventListener('click' , ()=>{
    sound.play();
});
pauseBtn.addEventListener('click' , ()=>{
    sound.pause();
})