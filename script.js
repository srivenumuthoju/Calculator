const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;
        if (value === 'AC') {
            display.value = '';
        }else if (value === 'DEL') {
            display.value = display.value.slice(0, -1);
        } else if (value === '+/-') {
            if (display.value.startsWith('+')) {
                display.value = display.value.slice(1);
            } else if (display.value.startsWith('-')) {
                display.value = display.value.slice(1);
            } else {
                display.value = '-' + display.value;
            }
        } else if (value === '%') {
            try {
                display.value = eval(display.value) / 100;
            } catch (error) {
                display.value = 'Error';
            } 
        } else if (value === '=') {
            try {
                display.value = eval(display.value);    
            } catch (error) {
                display.value = 'Error';
            }       
        } else {
            display.value += value;
        }
    });
});