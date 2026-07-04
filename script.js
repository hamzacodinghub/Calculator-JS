let display = document.querySelector('#calc-display');
let buttons = document.querySelectorAll('.btn');
let equalBtn = document.querySelector(".equal-btn")
buttons.forEach(function (buttons) {
    buttons.addEventListener('click', function (e) {
        let buttonText = e.target.textContent.trim();
        if (buttonText === 'C') {
            display.value = '';
        }
        else if (buttonText === '=') {
            if (display.value === "") {
                display.value = "";
            }
            else {

                try {
                    display.value = eval(display.value)
                }
                catch {
                    display.value = "Error!!"
                }
            }
        }
        else if (buttonText === 'BackSpace') {
            display.value = display.value.slice(0, -1);
        }
        else {
            display.value += e.target.innerHTML
        }
        display.scrollLeft = display.scrollWidth;

    })
})