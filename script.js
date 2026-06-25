const cardsArray = [
    {
        name:'shell', img:'blueshell.png',
    },

    {
        name:'bomb', img:'bobomb.png',
    },

    {
        name:'bullet', img:'bulletbill.png',
    },

    {
        name:'coin', img:'goomba.png',
    },

    {
        name:'mushroom', img:'peach.png',
    },

    {
        name:'mario', img:'mushroom.png',
    }

    // {
    //     name:'question', img:'star.png',
    // }
]

//grab the div of game area
const game = document.getElementById('game')

//create a section with class name grid
const grid = document.createElement('section')
grid.setAttribute('class','grid')

//append child in game div
game.appendChild(grid)

//for each loop for cardsArray
/*cardsArray.forEach((item)=>{
    const card = document.createElement('div')
    card.classList.add('card')

    //set the data namme attribute
    card.dataset.name = item.name

    card.style.backgroundImage = `url(${item.img})`
    grid.appendChild(card)

})*/

let gameGrid = cardsArray.concat(cardsArray)

gameGrid.sort(()=>0.5 - Math.random())

    gameGrid.forEach((item)=>{
    const card = document.createElement('div')
    card.classList.add('card')

    //set the data namme attribute
    card.dataset.name = item.name

    // card.style.backgroundImage = `url(${item.img})`

    const front = document.createElement('div')
    front.classList.add('front')
    front.style.backgroundImage = "url('star.png')"

    const back = document.createElement('div')
    
    back.classList.add('back')
    back.style.backgroundImage = `url(${item.img})`

    grid.appendChild(card)
    card.appendChild(front)
    card.appendChild(back)

})

let count = 0
let firstGuess = ''
let secondguess = ''
let previousTarget = null
let delay = 1500
let matchCount = 0; // New tracker
const totalPairs = cardsArray.length;

const match = ()=>{
    var selected = document.querySelectorAll('.selected')

    selected.forEach((card)=>{
        card.classList.add('match')
    })
    matchCount++;
    if (matchCount === totalPairs) {
        showWinMessage();
    }
};

const showWinMessage = () => {
    const message = document.createElement('div');
    message.id = 'win-message';
    message.innerText = 'Game Completed!';
    document.body.appendChild(message);
};

//Reset function
const resetGuess = ()=>{
    firstGuess = ''
    secondguess = ''
    count = 0

    var selected = document.querySelectorAll('.selected')
    selected.forEach((card)=>{
        card.classList.remove('selected')
    })
}

grid.addEventListener('click',function(event){
    let clicked = event.target

    if(clicked.nodeName==='SECTION' || clicked===previousTarget || clicked.parentNode.classList.contains('selected')){
        return 
    }

    if(count<2){
        count++
        
        if(count===1){
            firstGuess = clicked.parentNode.dataset.name
            console.log(firstGuess)
            clicked.parentNode.classList.add('selected')
        } else{
            secondguess = clicked.parentNode.dataset.name
            console.log(secondguess)
            clicked.parentNode.classList.add('selected')
        }


        if(firstGuess!=='' && secondguess !==''){
            if(firstGuess===secondguess){
                // match()
                // resetGuess()
                setTimeout(match,delay)
                setTimeout(resetGuess,delay)
            }
            else{
                // resetGuess()
                setTimeout(resetGuess,delay)
            }
        }
        //set previous target to clicked
        previousTarget = clicked
        console.log(previousTarget)
    }

    
})