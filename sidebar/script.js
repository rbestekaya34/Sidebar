const bars=document.querySelector('.fa-bars');
const sidebar=document.querySelector('.sidebar');
const button=document.querySelector('.fa-xmark');
bars.addEventListener('click',()=>{
  sidebar.classList.toggle('showSideBar')
})
button.addEventListener('click',()=>{
   sidebar.classList.remove('showSideBar')
})