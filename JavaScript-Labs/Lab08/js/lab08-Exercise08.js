// Biến toàn cục (Global scope)
var boxClass = 'movingDiv';

function outputBox(num) {
    // Biến cục bộ (Local scope)
    var box = "<div class='" + boxClass + "' id='div" + num + "'>";
    box += "This is div " + num;
    box += "</div>";
    return box;
}

