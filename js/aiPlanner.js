function runAI(){

let zones=document.getElementById("zones").value
let days=document.getElementById("days").value
let goal=document.getElementById("goal").value

let vehicles = zones * 12
let impressions = vehicles * days * 5000

document.getElementById("aiResult").innerHTML=

`
<h3>Recommended Campaign</h3>
Vehicles: ${vehicles}<br>
Projected Impressions: ${impressions.toLocaleString()}<br>
Objective: ${goal}
`

}