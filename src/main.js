import './style.css'

const main = document.querySelector('.main')
const konten = main.children
let temp = 1
let aktif = true
const menang = document.querySelector('#menang')
const m = document.querySelector('.M')
const bungkus = document.querySelector('.bungkus')
const petunjuk = document.querySelector('.petunjuk')

function reset(){
    for (let box of konten) {
        box.classList.remove('x', 'o', 'text-4xl', 'font-bold');
        box.textContent = ''
        
    }
    menang.classList.add('hidden')
    bungkus.classList.remove('opacity-10','pointer-events-none')

    temp = 1
}


document.body.addEventListener('click',function(e){
    if (!menang.contains(e.target) && !menang.classList.contains('hidden') && !bungkus.contains(e.target)){
        reset()
    }
})


function cek(){

    for (let i = 0;i<9;i+=3){
         if (konten[i].classList.contains('x')&& konten[i+1].classList.contains('x') &&  konten[i+2].classList.contains('x')){
                
                menang.classList.remove('hidden')
                m.textContent= '✖'
                bungkus.classList.add('opacity-10', 'pointer-events-none')
                petunjuk.textContent='MENANG'
              
                return true
            }
            if (konten[i].classList.contains('o')&& konten[i+1].classList.contains('o') &&  konten[i+2].classList.contains('o')){
                menang.classList.remove('hidden')
                m.textContent= '⭕'
                bungkus.classList.add('opacity-10', 'pointer-events-none')
                petunjuk.textContent='MENANG'
                return true
            }
    }

    for (let i =0;i<3;i++){
        if (konten[i].classList.contains('x')&& konten[i+3].classList.contains('x') &&  konten[i+6].classList.contains('x')){
               menang.classList.remove('hidden')
                m.textContent= '✖'
                bungkus.classList.add('opacity-10', 'pointer-events-none')
                petunjuk.textContent='MENANG'
                return true
            }
            if (konten[i].classList.contains('o')&& konten[i+3].classList.contains('o') &&  konten[i+6].classList.contains('o')){
                 menang.classList.remove('hidden')
                m.textContent= '⭕'
                bungkus.classList.add('opacity-10', 'pointer-events-none')
                petunjuk.textContent='MENANG'
                return true
            }
    }
    if (konten[0].classList.contains('x')&& konten[4].classList.contains('x') &&  konten[8].classList.contains('x')){
                menang.classList.remove('hidden')
                m.textContent= '✖'
                bungkus.classList.add('opacity-10', 'pointer-events-none')
                petunjuk.textContent='MENANG'
                return true
            }
    if (konten[0].classList.contains('o')&& konten[4].classList.contains('o') &&  konten[8].classList.contains('o')){
                menang.classList.remove('hidden')
                m.textContent= '⭕'
                bungkus.classList.add('opacity-10', 'pointer-events-none')
                petunjuk.textContent='MENANG'
                return true
            } 
    if (konten[2].classList.contains('x')&& konten[4].classList.contains('x') &&  konten[6].classList.contains('x')){
                menang.classList.remove('hidden')
                m.textContent= '✖'
                bungkus.classList.add('opacity-10', 'pointer-events-none')
                petunjuk.textContent='MENANG'
                return true
            }    
     if (konten[2].classList.contains('o')&& konten[4].classList.contains('o') &&  konten[6].classList.contains('o')){
                 menang.classList.remove('hidden')
                m.textContent= '⭕'
                bungkus.classList.add('opacity-10', 'pointer-events-none')
                petunjuk.textContent='MENANG'
                return true
            }
    let isi = 0
      for (let box of konten){
            if (box.classList.contains('o')||box.classList.contains('x') ){
                isi++
            }
            if (isi==9){
                menang.classList.remove('hidden')
                m.textContent= '🟰'
                bungkus.classList.add('opacity-10', 'pointer-events-none')
                petunjuk.textContent='SERI'
                
                return true
            }
            
           
        }
         
    return false  

    

}

    for (let i = 0;i< konten.length;i++){
    let item = konten[i]
    item.addEventListener('click',function(){
        if (temp%2==1){
            if (!item.classList.contains('x') && !item.classList.contains('o')){
                item.classList.add('text-4xl', 'font-bold', 'x')
                item.textContent = "✖"
                temp++
            }
            
        }else{
            if (!item.classList.contains('x') && !item.classList.contains('o')){
                item.classList.add('text-4xl','font-bold', 'o')
                item.textContent = "⭕"
                temp++
            }
            
            
        }
        
        cek()
       

    })
    
}








