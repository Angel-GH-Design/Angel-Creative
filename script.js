let slides = document.querySelectorAll('.slide');
let index = 0;
function showSlide(){
  slides.forEach((s,i)=>{s.classList.remove('active');});
  slides[index].classList.add('active');
  index = (index+1)%slides.length;
}
showSlide();
setInterval(showSlide,5000);

// Music toggle
const bgm=document.getElementById('bgm');
const btn=document.getElementById('musicToggle');
btn.addEventListener('click',()=>{
  if(bgm.muted){bgm.muted=false;bgm.play();btn.textContent='🔇 Music Off';}
  else{bgm.muted=true;btn.textContent='🔈 Music On';}
});
