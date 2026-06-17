
import { Howl } from 'howler';

import clickSrc from './assets/pnch.m4a';

import backgroundMusicSrc from './assets/background-song.mp3'
   
import spiderManSrc from './assets/spider-man-sound.mp3'
 
import thorSrc from './assets/thor-sound.m4a'

import capSrc from './assets/captain-america.mp3'

import venomSrc from './assets/venom-sound.mp3'

import ironManSrc from './assets/iron-man-sound.m4a'

import lokiSrc from './assets/loki-sound.m4a'

import ultronSrc from './assets/ultron-sound.mp3'

import winterSoldierSrc from './assets/winter-soldier-sound.m4a'






let score =0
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


const clickSound = new Howl({
  src: [clickSrc],
  volume: 0.5,
});
const backgroundMusic = new Howl({
  src: [backgroundMusicSrc],
  autoplay : true,
  volume: 0.5,
  loop: true
})
const spideySound = new Howl({
  src: [spiderManSrc],
  volume: 1,
  
})
const thorSound = new Howl({
  src: [thorSrc],
  volume: 1,
  })
  const capSound = new Howl({
    src: [capSrc],
    volume: 1,
    
  })
  const venomSound = new Howl({
    src: [venomSrc],
    volume: 1,
    
  })
  const ironManSound = new Howl({
    src: [ironManSrc],
    volume: 1,
    
  })
  const lokiSound = new Howl({
    src: [lokiSrc],
    volume: 1,
    
  })
  const ultronSound = new Howl({
    src: [ultronSrc],
    volume: 5,
    
  })
  const winterSoldierSound = new Howl({
    src: [winterSoldierSrc],
    volume: 1,
    
  })

clicker.addEventListener("click", function () {
  let clickAmt = 1 + (spideys ** 3.05) + (thors ** 5.05) + (caps ** 10.05) +(venoms ** 20.05) +( soldiers ** 35.05)
  updateScore(clickAmt)
  clickSound.play()
})
function gameLoop() {
  let clickAmt =  (ironMen ** 5.05) +(lokis ** 20.05) + (ultrons ** 30.05)
 updateScore(clickAmt)
}

let spiderMan = document.getElementById("spiderMan")
let spiderManCounter = document.getElementById("spiderManCounter")
let spideys = 0
spiderMan.addEventListener("click", function () {
  if (score >= 100) {
    updateScore(-100)
    spideys++
    spideySound.play()
    spiderManCounter.innerText = spideys + " Spider-Men"
  } else { alert('GET YOUR MONEY UP NOT YOUR FUNNY UP') }
  



})

let thor = document.getElementById("thor")
let thorCounter = document.getElementById("thorCounter")
let thors = 0
thor.addEventListener("click", function () {
  if (score >= 10000) {
    updateScore(-10000)
    thors++
    thorSound.play()
    thorCounter.innerText = thors + " Thor's"
  } else { alert('GET YOUR MONEY UP NOT YOUR FUNNY UP') }



})
let ironMan = document.getElementById("ironMan")
let ironManCounter = document.getElementById("ironManCounter")
let ironMen = 0
ironMan.addEventListener("click", function () {
  if (score >= 1000000) {
    updateScore(-100000)
    ironMen++
    ironManSound.play()
    ironManCounter.innerText = ironMen + " Iron men"
  } else { alert('GET YOUR MONEY UP NOT YOUR FUNNY UP') }



})



setInterval(gameLoop, 1000)
let captainAmerica = document.getElementById("captainAmerica")
let captainAmericaCounter = document.getElementById("captainAmericaCounter")
let caps = 0
captainAmerica.addEventListener("click", function () {
  if (score >= 100000000) {
    updateScore(-10000000)
    caps++
    capSound.play()
    
    captainAmericaCounter.innerText = caps + " Captain Americas"
  } else { alert('GET YOUR MONEY UP NOT YOUR FUNNY UP') }



})
let venom = document.getElementById("venom")
let venomCounter = document.getElementById("venomCounter")
let venoms = 0
venom.addEventListener("click", function () {
  if (score >= 1000000000) {
    updateScore(-100000000)
    venoms++
    venomSound.play()
     
    venomCounter.innerText = venoms + " Venoms"
  } else { alert('GET YOUR MONEY UP NOT YOUR FUNNY UP') }



})

let loki = document.getElementById("loki")
let lokiCounter = document.getElementById("lokiCounter")
let lokis = 0
loki.addEventListener("click", function () {
  if (score >= 100000000000) {
    updateScore(-100000000000)
    lokis++
    lokiSound.play()
     
    lokiCounter.innerText = lokis + " Lokis"
  } else { alert('GET YOUR MONEY UP NOT YOUR FUNNY UP') }



})
let ultron = document.getElementById("ultron")
let ultronCounter = document.getElementById("ultronCounter")
let ultrons = 0
ultron.addEventListener("click", function () {
  if (score >= 1000000000000) {
    updateScore(-1000000000000)
    ultrons++
    ultronSound.play()
     
    ultronCounter.innerText = ultrons + " ultrons"
  } else { alert('GET YOUR MONEY UP NOT YOUR FUNNY UP') }





})
let winterSoldier = document.getElementById("winterSoldier")
let winterSoldierCounter = document.getElementById("winterSoldierCounter")
let soldiers = 0
winterSoldier.addEventListener("click", function () {
  if (score >= 50000000000000) {
    updateScore(-500000000000000)
    soldiers++
    winterSoldierSound.play()
     
    winterSoldierCounter.innerText = soldiers + " Winter Soldiers"
  } else { alert('GET YOUR MONEY UP NOT YOUR FUNNY UP') }





})

