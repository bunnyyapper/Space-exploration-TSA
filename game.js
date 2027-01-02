alert("JS LOADED")
$(document).ready(function(){  /* runs only after html is loaded */
    $("#start-btn").click(function(){
        alert("clicked"!);
        $(this).hide();
        game();
});
function game(){
 /* gets info about the keydown event */
 $(document).keydown(function(e){
    let currentPosition = $("#platformer").position().left;
    if (e.key == "ArrowLeft" and currentPosition > 0 ){
        $("#platformer").css("left", "-=25px");
    }else if (e.key == "ArrowRight" and currentPosition < 900 ){
        $("#platformer").css("left", "+=25px");
    }
 })



}
});

   