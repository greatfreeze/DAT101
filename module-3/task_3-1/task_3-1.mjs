"use strict";
import { printOut, newLine } from "../../common/script/utils.mjs";

printOut("--- Part 1, 2, 3 ----------------------------------------------------------------------------------------");
/* Put your code below here!*/
printOut("Task 1, 2 and 3");
let wakeUpTime = 8;
if (wakeUpTime === 7) {
  printOut("I can take the bus to school.");
}
else if (wakeUpTime === 8) {
  printOut("I can take the train to school.");
}
else {
  printOut("I have to take the car to school.");
}
printOut(newLine);

printOut("--- Part 4, 5 --------------------------------------------------------------------------------------------");
/* Put your code below here!*/
printOut("Task 4, and 5");
let integerVariable = 0;

if (integerVariable > 0) {
  printOut("Positive");
} else if (integerVariable < 0) {
  printOut("Negative");
} else {
  printOut("Zero");
}

printOut(newLine);

printOut("--- Part 6 and 7 ----------------------------------------------------------------------------------------------");
/* Put your code below here!*/
printOut("Task 6, and 7")
let imageSize = Math.floor((Math.random()*8)+1)

if (imageSize < 4){
  printOut("Image is too small.")
}  else if (imageSize >= 6)
  printOut("Image is too large.")
 else {
  printOut("Thank you!")
}
printOut(newLine);

printOut("--- Part 8 ----------------------------------------------------------------------------------------------");
printOut("Task 8, and 9")
const monthList =["January", "February", "Mars", "April", "Mai",
"Juni", "Juli", "August", "September", "October", "November", "December"];
const noOfMonth = monthList.length;
const monthName = monthList[Math.floor(Math.random() * noOfMonth)]

if (monthName.includes("r") == true){
  printOut("Take your Vitamin D!")
} else {
  printOut("Go outside and touch grass!") //sorry professor i couldn't resist including the meme v_v , substituted for not taking vitamin D
}

if (monthName == "April" || monthName == "Juni" || monthName == "September" || monthName == "November") {
  printOut("30 dager");
} else if (monthName == "February") {
  printOut ("28 dager");
} else {
  printOut ("31 dager");
}

printOut(newLine);

/* Task 10*/
printOut("--- Part 10 ---------------------------------------------------------------------------------------------");
printOut("Task 10")
if (monthName == "Mars" || monthName == "Mai") {
  printOut("The Art Gallery is closed for refurbishing during " + monthName);
} else if (monthName == "April") {
  printOut("The Art Gallery has temporarily moved to the neighboring building during " + monthName);
} else {
  printOut("The Art Gallery is open during " + monthName);
}

printOut(newLine);
