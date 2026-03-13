function selectHabit(element)
{

    element.classList.toggle("selected");

}


function startChallenge()
{

    alert("Start Digital Detox Today!");

}


function startTimer()
{

    let time = 10;

    let timer = document.getElementById("timer");

    let x = setInterval(function()
    {

        timer.innerHTML = time;

        time--;

        if (time < 0)
        {
            clearInterval(x);
            timer.innerHTML = "Done";
        }

    },1000);

}