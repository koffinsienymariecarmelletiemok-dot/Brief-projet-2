document.querySelectorAll('.bloc-video').forEach(function(bloc){
  const video = bloc.querySelector('.video-exemple');
const bouton = bloc.querySelector('.btn-play');

bloc.addEventListener('click', function(){
  if(video.paused){
    document.querySelector('.video-exemple').forEach(function(v){
      if(v !== video) v.pause();
    });
    video.play();
  }else {
    video.pause();
  }
});
video.addEventListener('play', function () {
        bloc.classList.add('en-lecture');
        bouton.setAttribute('aria-label', 'mettre la vidéo en pause');
    });

    video.addEventListener('pause', function () {
        bloc.classList.remove('en-lecture');
        bouton.setAttribute('aria-label', 'lire la vidéo');
    });

    video.addEventListener('ended', function () {
        bloc.classList.remove('en-lecture');
        bouton.setAttribute('aria-label', 'lire la vidéo');
    });
});









