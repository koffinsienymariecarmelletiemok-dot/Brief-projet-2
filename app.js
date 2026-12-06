const video = document.querySelector('.video-fond');
const titre = document.querySelector('.titre');


async function LancerVideo(){
    try{
    video.muted = false;
    await video.play();
    }
    catch(erreur){
    video.muted = true;
    await video.play(); 
    }
    video.classList.add('visible')
}
video.addEventListener('playing',() => {titre.classList.add('cache');},
{once:true});

window.addEventListener('load',() => {setTimeout(LancerVideo ,1000);
});

