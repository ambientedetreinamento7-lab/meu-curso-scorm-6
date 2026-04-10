function ExecuteScript(strId)
{
  switch (strId)
  {
      case "6JVX2prdbcx":
        Script1();
        break;
      case "6TeW8nVbsi5":
        Script2();
        break;
      case "6cIYhX2xVha":
        Script3();
        break;
      case "6FuTfJsQXd0":
        Script4();
        break;
      case "6c1pDQfvPc7":
        Script5();
        break;
      case "6lQmnY77O9S":
        Script6();
        break;
      case "68KPpFTrUyu":
        Script7();
        break;
      case "6bEDQDdvyE3":
        Script8();
        break;
      case "5ngC64mRVRn":
        Script9();
        break;
      case "5WACBfXVNdz":
        Script10();
        break;
      case "5WU0VJJKCfZ":
        Script11();
        break;
      case "6DtiZtEor20":
        Script12();
        break;
      case "5WEhSUdZkL8":
        Script13();
        break;
  }
}

window.InitExecuteScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
var getKeyDown = player.getKeyDown;
var keydown = player.keydown;
var keyup = player.keyup;
window.Script1 = function()
{
  player.once(() => {
const target = object('6QHHGewXti6');
const duration = 750;
const easing = 'ease-out';
const id = '6BSst6cMFOq';
const shakeAmount = 2;
const delay = 0;
addToTimeline(
target.animate(
[ {translate: '0 0' }, 
{translate: `-${shakeAmount}px 0` }, 
{translate: '0 0' }, 
{translate: `${shakeAmount}px 0` }, 
{translate: '0 0' }, 
{translate: `-${shakeAmount}px 0` }, 
{translate: '0 0' } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

};
