let display = document.querySelector('#calc-display');
let buttons = document.querySelectorAll('.btn');
buttons.forEach(function (buttons) {
    buttons.addEventListener('click', function (e) {
        let buttonText = e.target.textContent.trim();
        if (buttonText === 'C') {
            display.value = '';
        }
        else if (buttonText === '=') {
            try {
                display.value = eval(display.value)
            }
            catch {
                display.value = "Error!!"
            }
        }
        else {
            display.value += e.target.innerHTML
        }
    })
})