const display = document.querySelector('.display'); // this line will select any HTML element with the class 'display'
const buttons = document.querySelectorAll('.buttons button'); // this line selcts all the buttons with class 'buttons'

let input = ''; // initializing input as an empty variable

// making use of a loop that will iterate over each button in 'button' class and attaches it to the event listener
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.value; // this line will retrieve and store the values when a button is clicked

        // I will make use of a switch method to easily determine what action to take when a button is clicked.
        switch(value){ 
            case 'Exit': //if Exit button is clicked, it will clear the display and pops up a message and the closes the window
                input = '';
                display.value = '';
                alert('Closing calculator...'); // this line will show a pop-up message
                window.close(); // this function will close the window
                break;
            case 'AC': // if AC button is clicked, the display will be cleared.
                input = '';
                display.value = '';
                break;
            case 'DEL': // if DEL button is clicked, it will delete the last character from the input
                input = input.slice(0, -1); // making use of a slice function
                display.value = input;
                break;
            case '=': // if = button is clicked, it will evaluate the expression stored in the input variable using eval() function
                // Making use of try catch to
                try{
                    input = eval(input).toString(); // this line will evaluate string in input and converts it into an expression and the returns the value as a string as I used a to string function
                    display.value = input;
                }
                catch(Error)
                {
                    display.value = 'Error'; // an error message will show up if the above expression is not successful
                    input = '';
                }
                break;
            default: // this line will append any other values into input 
                input += value;
                display.value = input;
                break;
        }
    })
})
