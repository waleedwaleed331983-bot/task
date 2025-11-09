let searchInput = document.querySelector("#search")
let x = document.querySelector("#my_first")

let y = document.querySelector("#my")
let arr = []
async function getWeather() {
    let weth = await fetch("https://api.weatherapi.com/v1/forecast.json?key=b89ec4e8e35241a98d1175010252810&q=lond")
    let arr = await weth.json()
    console.log(arr);
}

getWeather()


// async function displayWeather() {

//     let weth = await fetch("https://api.weatherapi.com/v1/forecast.json?key=b89ec4e8e35241a98d1175010252810&q=lond")
//     arr = await weth.json()
//     to = []
//     let cartona = ''
//     for (let i = 0; i < to.length; i++) {

//         cartona += `        

//         <div class="top_today text-secondary d-flex pt-2 ">
//                         <h6>Thursday</h6>
//                         <h6 class="ms-auto">30October</h6>
//                     </div>
//                     <div class="bottom_today b p">
//                         <h3 class="text-white pt-3 mb-1">${searchInput.value == arr[i].location.name}</h3>
//                         <p class="fa-6x fw-bold text-white mb-3">${arr[i].location.lat}</p>

//                         <img src="images/my_cloud.webp" class="w-25" alt="">
//                         <p class="text-primary mb-3">Partly cloudy</p>
//                         <div class="for_icons text-secondary">
//                             <i class="fa-solid fa-umbrella"></i>
//                             <span class="me-3">20%</span>
//                             <i class="fa-solid fa-wind"></i>
//                             <span class="me-3">18km/h</span>
//                             <i class="fa-solid fa-compass"></i>
//                             <span>East</span>
//                         </div>
//                     </div>
        
//         `
//     }
//     x.append(cartona)
    
// }

// displayWeather()


