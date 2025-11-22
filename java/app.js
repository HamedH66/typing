



const theTimer = document.querySelector('.timer');
const testArea = document.querySelector('#test-area');
const originText = document.querySelector('#origin-text p').innerHTML;
const textWrapper = document.querySelector('.test-wrapper');
const resetButton = document.querySelector('#reset');

var timer = [0, 0, 0, 0];
var timerRunning = false;
var interval;


function leadingZero(time) {
    if (time <= 9) {
        time = "0" + time;
    }
    return time;
};

function runTimer() {
    let currentTime = leadingZero(timer[0]) + ':' + leadingZero(timer[1]) + ':' + leadingZero(timer[2]);
    theTimer.innerHTML = currentTime;
    timer[3]++;
    timer[0] = Math.floor((timer[3] / 100) / 60);
    timer[1] = Math.floor((timer[3] / 100) - (timer[0] * 60));
    timer[2] = Math.floor(timer[3] - (timer[1] * 100) - (timer[0] * 6000));
};


testArea.addEventListener('keypress', start);


function start() {
    let textEnterd = testArea.value.length;
    // console.log(textEnterd);

    if (textEnterd == 0 && !timerRunning) {

        timerRunning = true;
        interval = setInterval(runTimer, 600);
    }


}




function spellCheck() {
    let textEnterd = testArea.value;
    let originTextMath = originText.substring(0, textEnterd.length);

    if (textEnterd == originText) {
        textWrapper.style.borderColor = 'green';
        clearInterval(interval);
    } else {

        if (textEnterd == originTextMath) {
            textWrapper.style.borderColor = 'yellow';

        } else {
            textWrapper.style.borderColor = 'red';
        }
    }
};

testArea.addEventListener('keyup', spellCheck);


function reset() {

    clearInterval(interval);
    timerRunning = false;
    theTimer.innerHTML ='00:'+'00:'+'00';
    timer[0]='0';
    timer[1]='0';
    timer[2]='0';
    timer[3]='0';
    


};

resetButton.addEventListener('click', reset);




