$(document).ready(function(){  /* runs only after html is loaded */
$("#start-btn").click(function(){
    $(this).hide();
    game();
});
function game(){
 $(document).keydown(function(e){
    let currentPosition = $("#platformer").position().left;
    if (e.key == "ArrowLeft" and currentPosition > 500 ){
        $("#platformer").css("left", "-=25px");
        console.log(changeX)
    }else if (e.key == "ArrowRight" and currentPosition > 0 ){
        $("#platformer").css("left", "+=25px");
    }
 })



}
});

   