let inp = document.querySelector('#total-count input');
let count = document.querySelector('#total-count #counter');


let linp = document.querySelector('#left-count input');
let lcount = document.querySelector('#left-count #counter');





inp.addEventListener('input', (data) =>
{    
    count.textContent = data.target.value.length;
    count.style.color = 'lightgreen';

    if (data.target.value.length == 0)
    {
    count.style.color = 'white';
    }
}
)



linp.addEventListener('input', (data) =>
{    
    lcount.textContent = 20 - data.target.value.length;
    lcount.style.color = 'lightgreen';
    const maxchar = 21;
    if(data.target.value.length == 0)
    {
    lcount.style.color = 'white';
    }


    if(20- data.target.value.length < 0)
    {
        lcount.style.color = 'red';
        lcount.textContent = 0;
        linp.value = linp.value.slice(0,maxchar);
    }
}
)



inp.addEventListener('keydown', (e) => {
    if (e.key == ' ') {
        e.preventDefault();
    }
});



linp.addEventListener('keydown', (e) => {
    if (e.key == ' ') {
        e.preventDefault();
    }
});






// inp.addEventListener('keyup', () => count.style.color = 'white')

// inp.addEventListener('keydown',()=> count.style.color = 'lightgreen')


// linp.addEventListener('keyup', () => lcount.style.color = 'white')

// linp.addEventListener('keydown',()=> lcount.style.color = 'lightgreen')
