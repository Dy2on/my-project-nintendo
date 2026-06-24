var shape_cnt = 10;
var $shape = $(".shape1, .shape2, .shape3");
var mouseX, mouseY, time_1 = 1, time_2 = 2, density = 10;

for (var i = 0; i < shape_cnt; i++) {
    if (i % 2) {
        $("<div/>", { id: "item_" + i }).addClass("layer1").appendTo($shape);
    } else {
        $("<div/>", { id: "item_" + i }).addClass("layer2").appendTo($shape);
    }
}

function shape_move(e) {
    mouseX = e.pageX / density;
    mouseY = e.pageY / density;
    TweenLite.to(".layer1", time_1, { x: mouseX, y: -mouseY, ease: Power4.easeOut }),
        TweenLite.to(".layer2", time_2, { x: -mouseX, y: mouseY, ease: Power4.easeOut });
}

$('body').on('mousemove', shape_move);