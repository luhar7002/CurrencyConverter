
document.getElementById("convert").addEventListener("click",function(event){
    event.preventDefault();
    const rates = {
        '$ USD' : 1,
        '₹ IND' : 83,
        '€ EUR' : 0.92,
        '¥ JPY' : 142,
        '£ GBP' : 0.78,
    };
    var amount = document.getElementById("amount-getter").value.trim();
    var fromCurrency = document.getElementById("from").value;
    var toCurrency = document.getElementById("to").value;

    if(isNaN(amount) || amount<=0)
    {
        alert("Please Enter a Valid Number");
        return;
    }

    var ans = (amount / rates[fromCurrency]) * rates[toCurrency];
    ans = ans.toFixed(2);

    var formattedAmount = parseFloat(amount).toLocaleString();
    var formattedAns = parseFloat(ans).toLocaleString()
    
    var form = document.querySelector("form");
    form.style.marginTop = "15px"
    var res = document.getElementById("result");
    res.style.display = "block";
    res.innerHTML = `
    <h2>${fromCurrency[0]}${formattedAmount} = ${toCurrency[0]}${formattedAns}</h2>
    `
})

document.getElementById("swap").addEventListener("click",function(event)
{
    event.preventDefault();
    var fromCurrency = document.getElementById("from");
    var toCurrency = document.getElementById("to");
    var temp = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;
})