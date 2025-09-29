const container = document.querySelector(".img-container")
const btn = document.querySelector(".btn")
imgNum = 6

btn.addEventListener("click", ()=>{
    createImage()
    
})

function createImage(){
    for (let i = 0; i < imgNum; i++) {
   
        const img = document.createElement("img")
        img.src = `https://picsum.photos/300?random=${Math.floor(Math.random()*1000)}`
        container.appendChild(img)
                                                                        
    }


    
}

