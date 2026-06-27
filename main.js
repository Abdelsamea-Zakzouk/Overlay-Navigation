function navigation() {
    var navbar =document.getElementById("navbar");
    var icon =document.getElementById("icon");

    if (icon.classList.contains('fa-bars')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
        navbar.style.left='0'
        
    }
    else{
        icon.classList.add('fa-bars');
        icon.classList.remove('fa-times');
        navbar.style.left='-100%'

    }
    
}

