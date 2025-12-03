
export let directions =[
    {direction:1,speed:0.7,maxRotation:6},
    {direction:2,speed:0.8,maxRotation:8},
    {direction:3,speed:0.4,maxRotation:4},
    {direction:4,speed:1,maxRotation:9},
    {direction:5,speed:0.5,maxRotation:12},
]

export function initRotation(){
  let cards = document.querySelector('.card')
  let scrollProgress = 0

window.addEventListener('scroll' , () =>{
  const scrollHeight = document.documentElement.scrollHeight - window.scrollHeight;
  scrollProgress = (window.scrollY - window.innerHeight)*100;

  cards.forEach((card,index) =>{
    const config = rotationConfig[index];
    const rotation = (scrollProgress / 100) * config.maxRotation * config.direction * config.speed; 
    card.style.transform = `rotateZ(${rotation}deg) rotateX(${rotation * 0.3}deg) rotateY(${rotation * 0.2}deg)`;
  })
})};

ini