/*
  Third-Party Code Attribution:
  This website uses the jQuery library hosted by Google Hosted Libraries.
  Source: https://google.com
  jQuery is openly licensed under the MIT License.
*/

$(document).ready(function(){  /* runs only after html is loaded */
 $(".galaxy").on("animationend", function(){ /* "animationend" is a built in event happens when animation done, */
     $(this).remove();   
    });
 $("#button-letter").click(function(){
  $("#button-letter").hide();
  $("#parent-letter").hide();
 })
 // Spawns a glowing trail dot wherever the mouse moves, mousemove is built in event, watches for mouse moving
 // event is eventObject passes to give detail about mouse movement
 $(document).on('mousemove', function(event) {
    let dot = $('<div class="trail-dot"></div>');
     // Positions the dot at the cursor's exact screen coordinates, .client built in properties
    dot.css({ left: event.clientX, top: event.clientY });
    $('body').append(dot);
    setTimeout(function() { dot.remove(); }, 1000);
});
const tips = [
  "Don't forget the extra space snacks! 🍓🚀",
  "Solar panels go in first so we have power on the Moon! ☀️",
  "Ice drills will melt Moon ice into drinking water! 🧊",
  "All packed and ready for Team Supernova liftoff! ✨"
];
let i = 0;
$("#bunnystep1").click(function() {
  $(".textSpeech span").text(tips[i]);
  i = i + 1;
  if (i >= tips.length) {
    i = 0;
  }
});
// input is built in browser event name works continously every time value chnages
$("#area-slider").on("input",function (){
let val=$("#area-slider").val();

if (val==='1'){
  $("#liquid").css({height:"15%",
    "background-color":"#285a9f"
  });
  $("#area-slider").css({"accent-color":"#7aa6e3"});
  $("#bulb").css({"background-color":"#285a9f"});
  $("#area-text").text("In deep lunar shadows, temperatures drop way below freezing 🥶");
}else if(val==='2'){
  $("#liquid").css({height:"55%",
    "background-color":"#fff067"
  });
  $("#area-slider").css({"accent-color":"#e3bb7a"})
  $("#bulb").css({"background-color":"#fff067"});
  $("#area-text").text("Right along the shadow's edge, temperatures swing hundreds of degrees in just a few steps 🤯");
}else if(val==='3'){
  $("#liquid").css({height:"100%",
    "background-color":"#ff5638"
  });
  $("#area-slider").css({"accent-color":"#ec2828"});
  $("#bulb").css({"background-color":"#ff5638"});
  $("#area-text").text("In direct sunlight, lunar rocks bake hotter than boiling water 🥵");
};
});
$(".step2").hide();
$(".next1").click(function (){
  $(".step1").hide();
  $(".step2").show();
})
$(".popup").hide()

$(".close-popup").click(function(){
  $(".popup").hide()
})
$("#spot1").click(function(){
  $(".popup").show()
  $("#popup-img").attr("src","landing-pad.png");
  $("#popup-text").text("Rockets kick up tons of sharp moon dust when they land, so we build a flat landing pad away from our base to keep our gear safe");
  $("#popup-title").text("1. Landing Pad!");
  $("#step2bunny-parent>.textSpeech").text("The landing pad for our ships!!");
  $("#step2bunny-parent>.textSpeech>span").css("transform","scaleX(-1)");
})
$("#spot2").click(function(){
  $(".popup").show()
  $("#popup-img").attr("src","ice-mine.png");
  $("#popup-text").text("Our digging rovers scoop up icy Moon dirt and turn it into fresh water for the whole base");
  $("#popup-title").text("2. Ice Mines!");
  $("#step2bunny-parent>.textSpeech").text("Ice mines used as a source of water!!");
   $("#step2bunny-parent>.textSpeech>span").css("transform","scaleX(-1)");
})
$("#spot3").click(function(){
  $(".popup").show()
  $("#popup-img").attr("src","living-dome.png");
  $("#popup-text").text("These pods keep air trapped inside so astronauts can take off their spacesuits, eat, and sleep safely on the Moon!");
  $("#popup-title").text("3. Living Domes!");
   $("#step2bunny-parent>.textSpeech>span").css("transform","scaleX(-1)");
  $("#step2bunny-parent>.textSpeech").text("Ice mines used as a source of water!!");
  
})

});
   
