//Leters 
const letters = "abcdefghijklmnopqrstuvwxyz";
// Get Array From Letters
let lettersArray = Array.from(letters);
//Select Letters Container 
let lettersContainer = document.querySelector('.letters');
//Genrate Letters 
lettersArray.forEach(letter => {
    //Create Span 
    let span = document.createElement("span");
    //Create Letter Text Nlde 
    let theLetter = document.createTextNode(letter);
    //Appened The Leeter To Span
    span.appendChild(theLetter);
    //Add Class On Span 
    span.className = "letter-box";
    //Append Span To The Letter Container 
    lettersContainer.appendChild(span);

});
//Objects Of Words + Categories
const words = {
    programming: ["php", "javascript","go", "scalal", "fortran", "r", "mysql","pythone"],
    movies: ["Prestige","Inception", "Parasits","Interstellar","Whiplash","Memnto","Caco","up"],
    people: ["Albert Einstein","Hitchock","Alexander","Clepopatra","Mahatma Ghandi"],
    countries:["Syria","Palestine","Yemen","Egypt","Bahrain","Qatar"]
}//Get Random Property
let allKey = Object.keys(words);

//Random Number Depend On Keys Length
let randomPropertNumber = Math.floor(Math.random() * allKey.length);
//Catergory 
let randomPropertName = allKey[randomPropertNumber];
//Category Words
let randomPropValue = words[randomPropertName];
//Random Number Depend On Words
let randomValueNumber = Math.floor(Math.random() * randomPropValue.length);
//The Choosen Word 
let randomValueValue = randomPropValue[randomPropertNumber]; 
//Set Categroy Info
document.querySelector(".game-info .category span").innerHTML = randomPropertName ;
//Select Letters guess Element 
let lettersGuessContainer = document.querySelector('.letter-guess');
//Convert Choosen Word To Array 
let lettersAndSpace = Array.from(randomValueValue);

//Create Spans Depened on Words 
lettersAndSpace.forEach(letter => {
    //Create Empty Span
    let emptySpan = document.createElement("span");
    //If Letter Is Space
    if (letter === " ") {
        //Add Class To The Span 
        emptySpan.className = "with-space";
    }
    //Append Spans To The Letters Guess Container
    lettersGuessContainer.appendChild(emptySpan) ;
})
//Select guess spans 
let guessSpans = document.querySelectorAll(".letter-guess span")


//set Wrong attepmts
let wrongAttepmts = 0; 

//Select The Draw Element
let theDraw =document.querySelector(".hangman-draw")

//Handel Clicking on Letters
document.addEventListener("click", (e) => {
//Set the Chosse Status
let theStatus = false;
if (e.target.className === 'letter-box') {
    e.target.classList.add("clicked")

    // Get Clicked litter
    let theClickedLetter = e.target.innerHTML.toLowerCase();
    let theChoosenword =Array.from(randomValueValue.toLowerCase())
    theChoosenword.forEach((wordLetter, WordIndex) => {
        if (theClickedLetter == wordLetter) {
            theStatus =true
            //loop on all guess Spans 
            guessSpans.forEach((span, spanIndex) => {
                if (WordIndex === spanIndex) {
                    span.innerHTML = wordLetter;
                }
            })
        }
    })
    //if Letter is Wrong
    if (theStatus !== true ) {
        // Increse The Wrong Attempts
        wrongAttepmts++;
        //Add Class Wrong On The Draw Elempent 
        theDraw.classList.add(`wrong-${wrongAttepmts}`)
        //play failed audio
        document.getElementById("fail").play();

        if (wrongAttepmts === 8) {
            endGame();
            lettersContainer.classList.add("finished")
        }
    } else {
        document.getElementById("success").play();
    }
}
}
)

//End Game Founction
function endGame() {
    let div = document.createElement("div")
    let divText = document.createTextNode(` Game Over ,  The Word is ${randomValueValue}`)
    div.appendChild(divText)
    div.className = 'popup'
    document.body.appendChild(div)
}