 const menuToggle = document.querySelector('.span-icon-btn');
 const secNav = document.getElementById('second-nav')
 
   
        menuToggle.addEventListener('click', function(e) {
            e.preventDefault()
           const isActive = menuToggle.classList.toggle('active');
            
            if(isActive){
                menuToggle.style.gap = '0.7rem';
                
            }else{
                menuToggle.style.gap = '';
            }

            secNav.classList.toggle('open', isActive);
        });

        
const yearEl = document.querySelector(".year");
const currentYear = new Date().getFullYear();
yearEl.textContent = currentYear;

const topText = document.querySelector('.span-h1-hero-1');
const bottomText = document.querySelector('.span-h1-hero-2');

window.addEventListener('scroll', () => {
  const scroll = window.scrollY;
   
   topText.style.transform = `translateX(${scroll * 2}px)`;    // merge spre dreapta
   bottomText.style.transform = `translateX(${-scroll * 2}px)`; // merge spre stânga
   
});

  let cards = document.querySelectorAll('.card')
  let scrollProgress = 0

   let directions =[
    {direction:2,speed:0.08,maxRotation:1.5},
    {direction:2,speed:0.08,maxRotation:1.2},
    {direction:-2,speed:0.08,maxRotation:1.3},
    {direction:2,speed:0.08,maxRotation:1.7},
    {direction:-1,speed:0.08,maxRotation:1.4},
]

 function initRotation(){


window.addEventListener('scroll' , () =>{
  const scrollHeight = document.documentElement.scrollHeight - window.scrollHeight;
  scrollProgress = (window.scrollY - window.innerHeight)*10;

  cards.forEach((card,index) =>{
    const config = directions[index];
    const rotation = (scrollProgress / 100) * config.maxRotation * config.direction * config.speed; 
    card.style.transform = `rotateZ(${rotation}deg) rotateX(${rotation * 0.3}deg) rotateY(${rotation * 0.2}deg)`;
  })
})};

initRotation()


