// fetch('./Pages/Magazin/data/banner.json')
//   .then(res => res.json())
//   .then(data => {
//     const banner = document.getElementById('banner');
//     banner.style.background = `url('${data.bannerImage}')`;
//   });


const tumb = document.querySelectorAll('.product-tumb')

tumb.forEach((card, index) => {
   card.style.background = `url(./assets-magazin/img/img${index+1}.png)`
    card.style.backgroundSize = "cover";
    card.style.backgroundPosition = "center";
})
  
