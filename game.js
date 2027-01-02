$(document).ready(function(){  /* runs only after html is loaded */
$("#start-btn").click(function(){
    $(this).hide();
    game();
});
function game(){
 $(document).keydown(function(e){
    if (e.key == "ArrowLeft"){
        $("#platformer").css("left", "-=25px");
        console.log(changeX)
    }else if (e.key == "ArrowRight"){
        $("#platformer").css("left", "+=25px");
    }
 })



}
});

   