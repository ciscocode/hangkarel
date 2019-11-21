/*
 * File: HangKarel.js
 * ------------------
 * This program plays a version of the classic Hangman game in which your
 * mission is to save Karel from being hung.
 */

/* Constants */
const GWINDOW_WIDTH = 500;          /* Width of the graphics window        */
const GWINDOW_HEIGHT = 300;         /* Height of the graphics window       */
const LETTER_BASELINE = 10;         /* Distance from bottom to the letters */
const LETTER_POINTSIZE = 18;        /* Font size used for letter buttons   */
const WORD_BASELINE = 45;           /* Inset from bottom to secret word    */
const WORD_POINTSIZE = 36;          /* Font size for the secret word       */
const MESSAGE_BASELINE = 110;       /* Inset from bottom to message area   */
const MESSAGE_POINTSIZE = 60;       /* Font size for messages              */
const MAX_INCORRECT_GUESSES = 7;    /* Number of incorrect guesses allowed */
const INCORRECT_COLOR = "#FF9999";  /* Color used for incorrect guesses    */
const CORRECT_COLOR = "#009900";    /* Color used to mark correct guesses  */

/* Constants that define the Karel image */
const KAREL_IMAGE_TOP = 20;         /* Inset from top to Karel image       */
const BODY_WIDTH = 60;              /* Width of Karel's body               */
const BODY_HEIGHT = 80;             /* Height of Karel's body              */
const BODY_COLOR = "#EEEEEE";       /* Fill color for Karel's body         */
const UPPER_NOTCH = 15;             /* Size of the upper right notch       */
const LOWER_NOTCH = 10;             /* Size of the lower left notch        */
const SCREEN_WIDTH = 32;            /* Width of the screen rectangle       */
const SCREEN_HEIGHT = 45;           /* Height of the screen rectangle      */
const SCREEN_INSET_X = 13;          /* Inset from left to the screen       */
const SCREEN_INSET_Y = 12;          /* Inset from top to the screen        */
const SLOT_WIDTH = 15;              /* Horizontal length of the disk slot  */
const SLOT_INSET_X = 30;            /* Inset from left to the disk slot    */
const SLOT_INSET_Y = 68;            /* Inset from top to the disk slot     */
const LEFT_LEG_INSET_Y = 55;        /* Inset from top to the left leg      */
const RIGHT_LEG_INSET_X = 24;       /* Inset from left to the right leg    */
const LEG_BREADTH = 8;              /* Breadth across each leg segment     */
const LEG_LENGTH = 20;              /* Length of each leg segment          */
const FOOT_BREADTH = 8;             /* Breadth across each foot segment    */
const FOOT_LENGTH = 20;             /* Length of each foot (overlaps leg)  */

/* Constants I have derived*/
const SPACE_BETWEEN_LETTERS = 15
const ALPHABET_STRING = "ABCDEFGHIJKLMONPQRSTUVWXYZ";
const ALPHABET_LABEL_LENGTH = 26*SPACE_BETWEEN_LETTERS
const Y_COORD_ALPHABET_LABEL = GWINDOW_HEIGHT-LETTER_BASELINE
const Y_COORD_SECRET_WORD = GWINDOW_HEIGHT - WORD_BASELINE

/* Main program */

function HangKarel() {
   let gw = GWindow(GWINDOW_WIDTH, GWINDOW_HEIGHT);
   let numWords = HANGKAREL_WORDS.length;
   let secret = HANGKAREL_WORDS[randomInteger(0, numWords - 1)];
   console.log(secret)
   // You fill in the rest along with any helper and callback functions.

   // Note: you should only be definiing functions as inner functions
   // because the function has no other way to access the information it needs
   // to execute as expected.  Restated, you should rely on parameter passing
   // and traditional top-level functions unless one or more pieces of
   // information can't possibly be passed in or returned.

   //the following variables are defined here so that they can be accessed in multiple functions
   let letterHeight;
   let dashedWord = ""
   let updatedAnswerString = ""

   for (let i=0; i<secret.length; i++) {
      dashedWord += "-"
   }
   let dashedLabel = GLabel(dashedWord)

   createAlphabetLabel();
   randomWord()
   gw.addEventListener("click", clickAction)

   function createAlphabetLabel() {
      //this function creates an Alphabet label that is centered at the bottom of the window
      let xCoordAlphabetLabel = (GWINDOW_WIDTH-ALPHABET_LABEL_LENGTH)*0.5
      for (let i=0; i<ALPHABET_STRING.length; i++) {
         let alphabetLabel = GLabel(ALPHABET_STRING[i])
         alphabetLabel.setFont("bold " + LETTER_POINTSIZE + "px" + " " + "'Courier'");
         gw.add(alphabetLabel, xCoordAlphabetLabel + SPACE_BETWEEN_LETTERS*i, Y_COORD_ALPHABET_LABEL)
         letterHeight = alphabetLabel.getHeight() //added this in to find the height of the letters in order to know which area of the letter could be clickable in my clickAction function
      } 
   }
   
   //the following function allows me to detect mouse clicks on letters
   function clickAction(e) {
      let label = gw.getElementAt(e.getX(),e.getY())
      if (gw.getElementAt(e.getX(),e.getY())!== null ) {
         clickableArea = GWINDOW_HEIGHT-LETTER_BASELINE-letterHeight //This is the area that allows me to click on the letters.  
         if (e.getY() >= clickableArea) {
            let labelString =label.getLabel() //this turns my label into a string
            for (let i =0; i<secret.length; i++) {
               if (labelString==secret.charAt(i)) { //checks each letter in the secret word to see if it matches the label string
                  label.setColor(CORRECT_COLOR) 
                  updateCorrectLetters(dashedWord,updatedAnswerString,i) //if the letter is correct I update the label in the cneter of the window
               }
            }
            if (label.getColor() !== CORRECT_COLOR) { //this sets incorrect letters to red
               label.setColor(INCORRECT_COLOR)
            }
         }   
      }
   }

   function randomWord() {
      //this function creates a randomWord and displays it in its hidden form
      dashedLabel.setFont("bold " + WORD_POINTSIZE + "px" + " " + "'Courier'")
      let xCoordSecretWord = (GWINDOW_WIDTH-dashedLabel.getWidth())*0.5
      gw.add(dashedLabel, xCoordSecretWord, Y_COORD_SECRET_WORD)
   }

   //this function updates the empty dashed label and replaces it with a new label that includes the correct letters that have been clicked
   function updateCorrectLetters(originalString, updatedAnswerString, indexOfLetter) {
      str1 = originalString.substring(0,indexOfLetter)
      str2 = secret.charAt(indexOfLetter)
      str3 = originalString.substring(indexOfLetter+1, originalString.length)
      updatedAnswerString = str1 + str2 + str3
      dashedWord = updatedAnswerString
      dashedLabel.setLabel(updatedAnswerString)
   }

   



}

