var all_products = document.querySelectorAll(".products  li")
var div = document.querySelector("#content")
var button = document.querySelector(button)
var div2 = document.querySelector("#show_content")
var total_price = 0 
all_products.forEach(function(item){
    item.onclick = function(){
        console.log("done")
        total_price += +(item.getAttribute("price"))
        div.innerHTML += item.textContent + "///"
        if(div.innerHTML != ""){
            button.style.display = "block"
            button.style.width ="200px"
            button.style.height ="45px"
        }
    }
})
button.onclick = function(){
    div2.innerHTML = total_price
}