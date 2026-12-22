window.InitUserScripts = function()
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
var jumpToSlide = player.jumpToSlide;
var jumpToScene = player.jumpToScene;
var jumpToNextSlide = player.jumpToNextSlide;
var jumpToPreviousSlide = player.jumpToPreviousSlide;
var replayTimeline = player.replayTimeline;
var showLayer = player.showLayer;
var hideLayer = player.hideLayer;
var pauseTimeline = player.pauseTimeline;
var resumeTimeline = player.resumeTimeline;
var seekTimeline = player.seekTimeline;
window.Script1 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script2 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script3 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script4 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script5 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script6 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script7 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script8 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script9 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script10 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script11 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script12 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script13 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script14 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script15 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script16 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script17 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script18 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script19 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script20 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script21 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script22 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script23 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script24 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script25 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script26 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script27 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script28 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script29 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script30 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script31 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script32 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script33 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script34 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script35 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script36 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script37 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script38 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script39 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script40 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script41 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script42 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script43 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script44 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script45 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script46 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script47 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script48 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script49 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script50 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script51 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script52 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script53 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script54 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script55 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script56 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script57 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script58 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script59 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

window.Script60 = function(triggerObject)
{
  var player = GetPlayer();
var appState = window.DS ? DS.appState : require("helpers/appState");

// 1. קריאה ושינוי של הווליום באודיו
var currentVol = appState.getVolume(); 
if (currentVol > 0) {
    appState.onToggleVolume(0);      // משתיק את הקורס
    player.SetVar("IsMuted", true);  // מעדכן את המשתנה ל-True
} else {
    appState.onToggleVolume(1);      // מפעיל את הסאונד
    player.SetVar("IsMuted", false); // מעדכן את המשתנה ל-False
}
}

};
