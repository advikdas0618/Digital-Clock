var d = new Date();

 var hours= d.getHours();
//  console.log(hours);
 var minutes=d.getMinutes();
//  console.log(minutes);
  var seconds= d.getSeconds();
  //console.log(seconds);


function timers(){
document.getElementById("head1").innerHTML=days + " days" + "<br>" + hours + " hours" + "<br>" +  minutes + " minutes" + "<br>" + seconds + " seconds" + "<br>";
seconds--;
if (seconds == 0){
    seconds=59;
    minutes--;
}
else if (minutes == 0 ){
    minutes=59;
    hours--;
}
else if (hours == 0){
    hours=23;
    days--;
}
setTimeout(timers, 1000);
}
timers();