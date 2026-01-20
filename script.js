// fade-in
document.querySelectorAll('section').forEach(s=>{
s.style.opacity=0;
s.style.transform='translateY(40px)';
});

window.addEventListener('scroll',()=>{
document.querySelectorAll('section').forEach(s=>{
if(s.getBoundingClientRect().top < window.innerHeight-100){
s.style.opacity=1;
s.style.transform='translateY(0)';
s.style.transition='0.8s ease';
}
});
});