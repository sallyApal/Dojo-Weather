// 1. Alert user clicking custom city selectors
function loadingReport(element) {
    alert("Loading weather report... " + element.innerText);
}

// 2. Clear out the cookie row banner box panel component
function acceptCookies() {
    var cookiePanel = document.querySelector("#cookiePanel");
    cookiePanel.remove();
}

// 3. Mathematical conversion calculations routine on selection trigger
function convertTemp(element) {
    var targetTemps = document.querySelectorAll(".high, .low");
    
    for (var i = 0; i < targetTemps.length; i++) {
        var currentTempNum = parseInt(targetTemps[i].innerText);
        
        if (element.value === "F") {
            // Celcius to Fahrenheit conversion formula
            var fahrenheitValue = Math.round((currentTempNum * 9 / 5) + 32);
            targetTemps[i].innerText = fahrenheitValue;
        } else {
            // Fahrenheit to Celcius conversion formula
            var celsiusValue = Math.round((currentTempNum - 32) * 5 / 9);
            targetTemps[i].innerText = celsiusValue;
        }
    }
}