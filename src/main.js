
let score = 1000000
let clicker = document.getElementById("clicker")
let scoreDisplay = document.getElementById("scoreDisplay")
const formatter= new Intl.NumberFormat('en-US',{
  maximumFractionDigits: 0,
  notation: 'compact',
  compactDisplay: 'short'
})
function updateScore(amount) {
  score += amount
  scoreDisplay.innerText = formatter.format(score) + ' POWER'

}

clicker.addEventListener("click", function () {
  let clickAmt = 1 + (spideys ** 1.05) + (thors ** 5.05)
  updateScore(clickAmt)
})

let spiderMan = document.getElementById("spiderMan")
let spiderManCounter = document.getElementById("spiderManCounter")
let spideys = 0
spiderMan.addEventListener("click", function () {
  if (score >= 100) {
    updateScore(-100)
    spideys++
    spiderManCounter.innerText = spideys + " Spider-Men"
  } else { alert('GET YOUR MONEY UP NOT YOUR FUNNY UP') }



})

let thor = document.getElementById("thor")
let thorCounter = document.getElementById("thorCounter")
let thors = 0
thor.addEventListener("click", function () {
  if (score >= 1000) {
    updateScore(-1000)
    thors++
    thorCounter.innerText = thors + " Thor's"
  } else { alert('GET YOUR MONEY UP NOT YOUR FUNNY UP') }



})
let ironMan = document.getElementById("ironMan")
let ironManCounter = document.getElementById("ironManCounter")
let ironMen = 0
ironMan.addEventListener("click", function () {
  if (score >= 10000) {
    updateScore(-10000)
    ironMen++
    ironManCounter.innerText = ironMen + " Iron men"
  } else { alert('GET YOUR MONEY UP NOT YOUR FUNNY UP') }



})


function gameLoop() {
  let clickAmt =  (ironMen ** 5.05)
 updateScore(clickAmt)
}
setInterval(gameLoop, 1000)