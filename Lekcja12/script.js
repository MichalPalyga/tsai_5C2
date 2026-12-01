let wzor = document.getElementById('trzy')
let wzory = document.getElementById('wzory')
let kolory = document.getElementById('kolory')
let ksztalty = document.getElementById('ksztalty')
let kolor = document.getElementById('jeden')
let ksztalt = document.getElementById('dwa')
let zdjecia = document.getElementById('zdjecia')

    for (let i = 1; i <= 10; i++) {
        const img = document.createElement('img')
        img.src = i + '.jpg'
        img.className = 'wzory'
        img.title = i
        zdjecia.appendChild(img)
    }

kolory.addEventListener('mouseover',()=>{
    jeden.style.display = 'block'
    dwa.style.display = 'none'
    trzy.style.display = 'none'
    kolory.style.backgroundColor = 'Salmon'
    wzory.style.backgroundColor = 'Crimson'
    ksztalty.style.backgroundColor = 'Crimson'
})
ksztalty.addEventListener('mouseover',()=>{
    jeden.style.display = 'none'
    dwa.style.display = 'block'
    trzy.style.display = 'none'
    kolory.style.backgroundColor = 'Crimson'
    wzory.style.backgroundColor = 'Crimson'
    ksztalty.style.backgroundColor = 'Salmon'
})
wzory.addEventListener('mouseover',()=>{
    jeden.style.display = 'none'
    dwa.style.display = 'none'
    trzy.style.display = 'block'
    kolory.style.backgroundColor = 'Crimson'
    wzory.style.backgroundColor = 'Salmon'
    ksztalty.style.backgroundColor = 'Crimson'
})