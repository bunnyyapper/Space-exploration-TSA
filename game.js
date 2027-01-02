console.log("JS LOADED");
$(document).ready(function(){  /* runs only after html is loaded */
    $("#start-btn").click(function(){
        console.log("clicked");
        $(this).hide();
        game();
});
function game(){
 /* gets info about the keydown event */
 $(document).keydown(function(e){
    let currentPosition = $("#platformer").position().left;
    if (e.key == "ArrowLeft" && currentPosition > 0 ){
        $("#platformer").css("left", "-=60px");
        /* checks if platformerright edge stays within the width of canvas, position from the left edge plus platformer width stays inside width*/
    }else if (e.key == "ArrowRight" && currentPosition + $("#platformer").width() < $("#canvas").width() ){
        $("#platformer").css("left", "+=60px");
    }
 });
 const supplies= [
    "💧",
    "🔋",
    "🍱",
    "💨"
 ];


}
});

   