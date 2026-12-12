/*
  Third-Party Code Attribution:
  This website uses the jQuery library hosted by Google Hosted Libraries.
  Source: https://google.com
  jQuery is openly licensed under the MIT License.
*/

$(document).ready(function(){  /* runs only after html is loaded */
 $(".galaxy").on("animationend", function(){ /* "animationend" is a built in event happens when animation done, */
     $(this).remove();   /*removes the galaxy image after animation is done */ 
    });
 $("#button-letter").click(function(){
  $("#button-letter").hide();
  $("#parent-letter").hide();
 })
 $(document).on('mousemove', function(event) {
    let dot = $('<div class="trail-dot"></div>');
    dot.css({ left: event.clientX, top: event.clientY });
    $('body').append(dot);
    setTimeout(function() { dot.remove(); }, 800);
});

});
   
