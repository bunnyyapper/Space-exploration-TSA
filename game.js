$(document).ready(function(){  /* runs only after html is loaded */
$("#start-btn").click(function(){
    game();
    $("this").hide()
});
function game(){
 $(document).keydown(function(e){
    if e.key == "ArrowLeft":
    $("platformer").css("left", "+=25px")
 })



}
});

   