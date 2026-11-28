function dark(){
    let element = document.body;
    element.classList.toggle("dark-mode");
}

let menuBox = document.getElementById("content-menu");

function cross(x){
    if(x) x.classList.toggle("change");
    if(menuBox){
        if(menuBox.style.display == "block"){
            menuBox.style.display = "none";
        }else{
            menuBox.style.display = "block";
        }
    }
}

// Close mobile menu when a link is clicked
if(menuBox){
    menuBox.querySelectorAll("a").forEach(function(link){
        link.addEventListener("click", function(){
            menuBox.style.display = "none";
            var burger = document.querySelector(".threelines");
            if(burger) burger.classList.remove("change");
        });
    });
}

// Copy code snippet button
function copyCode(btn){
    var code = document.getElementById("heroCode");
    if(!code) return;
    var text = code.innerText;
    if(navigator.clipboard){
        navigator.clipboard.writeText(text).then(function(){
            btn.innerHTML = '<i class="fa fa-check"></i> Copied!';
            setTimeout(function(){ btn.innerHTML = '<i class="fa fa-copy"></i> Copy'; }, 2000);
        });
    }
}

// Monthly / Yearly pricing toggle
var yearly = false;
function toggleBilling(){
    yearly = !yearly;
    var sw = document.querySelector(".switch");
    if(sw) sw.classList.toggle("yearly", yearly);
    var m = document.getElementById("monthly-label");
    var y = document.getElementById("yearly-label");
    if(m) m.classList.toggle("active", !yearly);
    if(y) y.classList.toggle("active", yearly);
    document.querySelectorAll(".price-card .amount[data-monthly]").forEach(function(el){
        el.textContent = yearly ? el.getAttribute("data-yearly") : el.getAttribute("data-monthly");
    });
}
