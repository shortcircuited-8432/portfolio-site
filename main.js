const cog = document.getElementById('cog-graphic');

  cog.addEventListener('mouseenter', () => {
    cog.getAnimations().forEach(anim => anim.playbackRate = 2);
  });

  cog.addEventListener('mouseleave', () => {
    cog.getAnimations().forEach(anim => anim.playbackRate = 1);
  });