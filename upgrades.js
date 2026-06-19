//precos dos auto cliker
//first
var price_firstAutoCliker = 10
var quant_firstAutoCliker = 0
var bonus_firstAutoCliker = 0.1
var total_firstAutoCliker = 0

//second
var price_secondAutoCliker = 20
var quant_secondAutoCliker = 0
var bonus_secondAutoCliker = 5
var total_secondAutoCliker = 0

//third
var price_thirdAutoCliker = 30
var quant_thirdAutoCliker = 0
var bonus_thirdAutoCliker = 10
var total_thirdAutoCliker = 0

//fourth
var price_fourthAutoCliker = 30
var quant_fourthAutoCliker = 0
var bonus_fourthAutoCliker = 15
var total_fourthAutoCliker = 0

//fourth
var price_fourthAutoCliker = 40
var quant_fourthAutoCliker = 0
var bonus_fourthAutoCliker = 15
var total_fourthAutoCliker = 0

//fifth
var price_fifthAutoCliker = 50
var quant_fifthAutoCliker = 0
var bonus_fifthAutoCliker = 20
var total_fifthAutoCliker = 0

//cliker upgrades
//first cliker upgrade
function upgradeClikerFirst(){
    let price =10
    if (trash >= price){
        trash =  trash - price
        ClikerMultiplier = ClikerMultiplier + ClikerMultiplier
        upgradeCliker_first.style.display = 'none'
        displayQuantAtulize()
    }else {

    }
}

//second cliker upgrade
function upgradeClikerSecond(){
    let price =10
    if (trash >= price){
        trash =  trash - price
        ClikerMultiplier = ClikerMultiplier + ClikerMultiplier
        upgradeCliker_second.style.display = 'none'
        displayQuantAtulize()
    }else {

    }
}

//auto clikers upgrades
//first
function upgradeAutoClikerFirst(){
    let price = 10
    if(trash >=price){
        trash = trash - price
        autoColect = autoColect - (quant_firstAutoCliker*bonus_firstAutoCliker) + (quant_firstAutoCliker*(bonus_firstAutoCliker+bonus_firstAutoCliker))
        bonus_firstAutoCliker=bonus_firstAutoCliker+bonus_firstAutoCliker
        upgradeAutoCliker_first.style.display = 'none'
    }else{

    }
}

//second
function upgradeAutoClikerSecond(){
    let price = 10
    if(trash >=price){
        trash = trash - price
        autoColect = autoColect - (quant_secondAutoCliker*bonus_secondAutoCliker) + (quant_secondAutoCliker*(bonus_secondAutoCliker+bonus_secondAutoCliker))
        bonus_secondAutoCliker=bonus_secondAutoCliker+bonus_secondAutoCliker
        upgradeAutoCliker_second.style.display = 'none'
    }else{

    }
}

//auto clikers
//first auto cliker
function autoColectFirst(){
    if (trash >= price_firstAutoCliker){
        trash =  trash - price_firstAutoCliker
        autoColect = autoColect + bonus_firstAutoCliker
        total_firstAutoCliker = total_firstAutoCliker + bonus_firstAutoCliker
        displayQuantAtulize()
        price_firstAutoCliker = price_firstAutoCliker * 1.3
        quant_firstAutoCliker=quant_firstAutoCliker+1
        autoColect_first.innerHTML = `
        <h1 style="position: relative; font-family: 'Jersey 10';font-size:50px;top:0px;left: 15px;">Fishing Man</h1>
        <div class='priceAutocliker' style="font-family: 'Jersey 10'; font-size: 50px; color: #43A6B1; -webkit-text-stroke: 1px #2E1145; left: 50px; top: 150px;">
            Price:<br><span style="position: relative;font-family: 'Jersey 10';color: #FF0066;text-shadow:-2px 0 black;font-size:70px;top:-27px">${Math.floor(price_firstAutoCliker * 100) / 100}</span>
        </div>
        <div class='qauntAutocliker' style="left: -110px; top: 120px; font-family: 'Jersey 10'; opacity: 0.5; text-shadow: 0px 4px 4px #00000040;">
            ${quant_firstAutoCliker}
        </div>
        <img src="img/fishingman.png" alt="" style="position: relative; right: -42px; top: -25px;">
        <p style="position: relative; color: #2b2012b2; opacity: 0.9; top: -70px; font-family: 'Jaini Purva'; font-size: 15px; line-height: 100%; letter-spacing: 0%;left: -20px;text-shadow: 0px 4px 4px #00000040;">He’s fishing. You’re<br>winning. Fair deal!</p>
        `;
    }else {
        
    }
}

//second auto cliker
function autoColectSecond(){
    if (trash >= price_secondAutoCliker){
        trash =  trash - price_secondAutoCliker
        autoColect = autoColect + bonus_secondAutoCliker
        displayQuantAtulize()
        price_secondAutoCliker = price_secondAutoCliker * 1.3
        quant_secondAutoCliker=quant_secondAutoCliker + 1
        autoColect_second.innerHTML = `
        <h1 style="position: relative; font-family: 'Jersey 10'; font-size: 50px; top: -5px; left: -15px;">Sir.QuacksALot</h1>
        <div class="priceAutocliker" style="font-family: 'Jersey 10'; font-size: 50px; color: #43A6B1; -webkit-text-stroke: 1px #2E1145; right: -290px; top: 150px;">
            Price:<br>
            <span style="position: relative; font-family: 'Jersey 10'; color: #FF0066; text-shadow: -2px 0 black; font-size: 70px; top: -27px;">
                ${Math.floor(price_secondAutoCliker * 100) / 100}
            </span>
        </div>
        <div class="qauntAutocliker" style="left: 230px; top: 110px; font-family: 'Jersey 10'; opacity: 0.5; text-shadow: 0px 4px 4px #00000040;">
            ${quant_secondAutoCliker}
        </div>
        <img src="img/quack.png" alt="" style="position: relative; left: -73px; top: 0px; transform: scaleX(-1); width: 140px;">
        <p style="position: relative; color: #2b2012b2; opacity: 0.9; top: -60px; font-family: 'Jaini Purva'; font-size: 15px; line-height: 100%; letter-spacing: 0%; left: 20px; text-shadow: 0px 4px 4px #00000040;">
            Talks trash. <br>Cleans trash.
        </p>
        `;
    }else {
        
    }
}

//third auto cliker
function autoColectThird(){
    if (trash >= price_thirdAutoCliker){
        trash =  trash - price_thirdAutoCliker
        autoColect = autoColect + bonus_thirdAutoCliker
        displayQuantAtulize()
        price_thirdAutoCliker = price_thirdAutoCliker * 1.3
        quant_thirdAutoCliker=quant_thirdAutoCliker + 1
        autoColect_third.innerHTML = `
        <h1 style="position: relative;font-family: 'Jersey 10';font-size:50px;top:-20px;left: 15px;">Trashbot</h1>
        <div class="priceAutocliker" style="font-family: 'Jersey 10'; font-size:50px; color: #43A6B1; -webkit-text-stroke: 1px #2E1145; left: 50px; top: 100px;">
            Price:<br>
            <span style="position: relative; font-family: 'Jersey 10'; color: #FF0066; text-shadow: -2px 0 black; font-size: 70px; top: -27px;">
                ${Math.floor(price_thirdAutoCliker * 100) / 100}
            </span>
        </div>
        <div class="qauntAutocliker" style="left: -110px; top: 120px; font-family: 'Jersey 10'; opacity: 0.5; text-shadow: 0px 4px 4px #00000040;">
            ${quant_thirdAutoCliker}
        </div>
        <img src="img/robo.png" alt="" style="position: relative; right: -65px; top: 25px; width: 150px;">
        <p style="position: relative; color: #2b2012b2; opacity: 0.9; top: -40px; font-family: 'Jaini Purva'; font-size: 15px; line-height: 100%; letter-spacing: 0%; left: -50px; text-shadow: 0px 4px 4px #00000040;">
            Trash detected.<br>Trash annihilated.
        </p>`;
    }else {
        
    }
}

//fourth auto cliker
function autoColectFourth(){
    if (trash >= price_fourthAutoCliker){
        trash =  trash - price_fourthAutoCliker
        autoColect = autoColect + bonus_fourthAutoCliker
        displayQuantAtulize()
        price_fourthAutoCliker = price_fourthAutoCliker * 1.3
        quant_fourthAutoCliker=quant_fourthAutoCliker + 1
        autoColect_fourth.innerHTML = autoColect_fourth.innerHTML = `
        <h1 style="position: relative; font-family: 'Jersey 10'; font-size: 50px; top: -5px; left: -15px;">
            Captain Clean
        </h1>
        <div class="priceAutocliker" style="font-family: 'Jersey 10'; font-size: 50px; color: #43A6B1; -webkit-text-stroke: 1px #2E1145; right: -290px; top: 150px;">
            Price:<br>
            <span style="position: relative; font-family: 'Jersey 10'; color: #FF0066; text-shadow: -2px 0 black; font-size: 70px; top: -27px;">
                ${Math.floor(price_fourthAutoCliker * 100) / 100}
            </span>
        </div> 
        <div class="qauntAutocliker" style="left: 100px; top: 90px; font-family: 'Jersey 10'; opacity: 0.5; text-shadow: 0px 4px 4px #00000040;">
            ${quant_fourthAutoCliker}
        </div>
        <img src="img/captain.png" alt="" style="position: relative; left: -80px; top: 5px; width: 120px;">
        <p style="position: relative; color: #2b2012b2; opacity: 0.9; top: -60px; font-family: 'Jaini Purva'; font-size: 15px; line-height: 100%; letter-spacing: 0%; text-shadow: 0px 4px 4px #00000040; left: 30px;">
            Not an actual captain.<br> But don't tell him that.
        </p>
        `;
    }else {
        
    }
}

//fifth auto cliker
function autoColectFifth(){
    if (trash >= price_fifthAutoCliker){
        trash =  trash - price_fifthAutoCliker
        autoColect = autoColect + bonus_fifthAutoCliker
        displayQuantAtulize()
        price_fifthAutoCliker = price_fifthAutoCliker * 1.3
        quant_fifthAutoCliker=quant_fifthAutoCliker + 1
        autoColect_fifth.innerHTML = `
        <h1 style="position: relative; font-family: 'Jersey 10'; font-size: 50px; top: 0px; left: 15px;">
            Wizardo
        </h1>
        <div class="priceAutocliker" style="font-family: 'Jersey 10'; font-size: 50px; color: #43A6B1; -webkit-text-stroke: 1px #2E1145; left: 50px; top: 150px;">
            Price:<br>
            <span style="position: relative; font-family: 'Jersey 10'; color: #FF0066; text-shadow: -2px 0 black; font-size: 70px; top: -27px;">
                ${Math.floor(price_fifthAutoCliker * 100) / 100}
            </span>
        </div>
        <div class="qauntAutocliker" style="left: -50px; top: 80px; font-family: 'Jersey 10'; opacity: 0.5; text-shadow: 0px 4px 4px #00000040;">
            ${quant_fifthAutoCliker}
        </div>
        <img src="img/mage.png" alt="" style="position: relative; right: -72px; top: -15px; width: 200px;">
        <p style="position: relative; color: #2b2012b2; opacity: 0.9; top: -130px; font-family: 'Jaini Purva'; font-size: 15px; line-height: 100%; letter-spacing: 0%; left: -40px; text-shadow: 0px 4px 4px #00000040;">
            Casts 'Cleanus Maximus'.<br> Sometimes backfires.
        </p>
        `;
    }else {
        
    }
}

//game tick
setInterval(function(){
    trash = trash + autoColect*.1
    displayQuantAtulize()
}, 100)