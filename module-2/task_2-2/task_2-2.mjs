"use strict";
import { printOut, newLine } from "../../common/script/utils.mjs";


printOut("--- Part 1 ----------------------------------------------------------------------------------------------");
// 2 + 3 * 2 - 4 * 6 = -16
const modified1Sum = 2 + 3 * (2 - 4) * 6;
printOut(modified1Sum);
console.log(modified1Sum);
printOut(newLine);

printOut("--- Part 2 ----------------------------------------------------------------------------------------------");
let meterPart = 25;
let centimeterPart = 34; 
let millimeterPart = ((meterPart * 100) + centimeterPart) * 10;

const inch = 25.4;
let inchPart = millimeterPart / inch
Math.round(inchPart);
let inchPartSum = inchPart.toFixed(2);


printOut(inchPartSum);
printOut(newLine);

printOut("--- Part 3 ----------------------------------------------------------------------------------------------");
let days = 3;
let hours = 12;
let minutes = 14;
let seconds = 45;

let totalminutes = (days * 24 * 60) + (hours * 60) + minutes + (seconds / 60);

printOut(totalminutes);
printOut(newLine);

printOut("--- Part 4 ----------------------------------------------------------------------------------------------");
const minutesToConvert = 6322.52;
let toDays = (minutesToConvert / (60 * 24))
let toHours = (toDays%1)* 24
let toMinutes = (toHours%1)* 60
let toSeconds = (toMinutes%1)* 60


let roundedDays = Math.floor(toDays);
let roundedHours = Math.floor(toHours);
let roundedMinutes = Math.floor(toMinutes);
let roundedSeconds = Math.round(toSeconds);


printOut(roundedDays + " days"); 
printOut(roundedHours + " hours"); 
printOut(roundedMinutes + " minutes");
printOut(roundedSeconds + " seconds");
printOut(newLine);

printOut("--- Part 5 ----------------------------------------------------------------------------------------------");
let startingUSD = 54
const exchangeRate = 76/8.6

let startingNok = startingUSD * exchangeRate;
let nok =  Math.round(startingNok);
printOut(startingUSD + "$");
printOut(nok + "kr");
printOut(newLine);

printOut("--- Part 6 ----------------------------------------------------------------------------------------------");
let quote = "There is much between heaven and earth that we do not understand.";
let norwegianQuote = "Det er mye mellom himmel og jord som vi ikke forstår.";

printOut("This is for the english quote:");
printOut(quote.length);
printOut(quote.charAt(19));
printOut(quote.substring(35,35+8));
printOut(quote.charAt(33));
printOut(newLine);

printOut("This is for the norwegian quote:");
printOut(norwegianQuote.length);
printOut(norwegianQuote.charAt(19));
printOut(norwegianQuote.substring(35, 35+8));
printOut(norwegianQuote.lastIndexOf("j"));

printOut(newLine);

printOut("--- Part 7 ----------------------------------------------------------------------------------------------");
let firstBoolean = 5 > 3;
let secondBoolean = 7 >= 7;
let thirdBoolean = "a" > "b";
let fourthBoolean = "1" > "a";
let fifthBoolean = "2500" > "abcd";
let sixthBoolean = "arne" != "thomas";
let seventhBoolean = "2" === "5";
let eighthBoolean = ("abcd" > "bcd");


printOut("1. " + firstBoolean);
printOut("2. " + secondBoolean);
printOut("3. " + thirdBoolean);
printOut("4. " + fourthBoolean);
printOut("5. " + fifthBoolean);
printOut("6. " + sixthBoolean);
printOut("7. " + seventhBoolean);
printOut("8. " + eighthBoolean);
printOut(newLine);

printOut("--- Part 8 ----------------------------------------------------------------------------------------------");
let firstStringHere = "254";
let secondStringHere = "54.73";
let thirdStringHere = "25 kroner";

let firstNumber = Number(firstStringHere);
let secondNumber = Number(secondStringHere);
parseInt(thirdStringHere);
let thirdNumber = thirdStringHere


printOut(firstNumber);
printOut(secondNumber);
printOut(thirdNumber);
printOut(newLine);

printOut("--- Part 9 ----------------------------------------------------------------------------------------------");
const minimum = 1;
const maximum = 360;

let r = Math.floor(Math.random() * (maximum - minimum + 1)) + minimum;
printOut(r);
printOut(newLine);

/* Task 10*/
printOut("--- Part 10 ---------------------------------------------------------------------------------------------");
let daysToConvert = 131
let weeksLeft = Math.floor(daysToConvert/7)
let daysLeft = daysToConvert % 7

printOut(weeksLeft + " weeks and " + daysLeft + " days");
printOut(newLine);

printOut("--- Thank You, Onto The Conversation Portion ------------------------------------------------------------");