let weather = document.querySelector('.temp');
let input = document.querySelector('.city');

const handlebtn = () => {
    input.placeholder = "Serch...";
    input.classList.remove('red-placeholder');
     input.classList.remove('blue-placeholder')
    input.style = 'border:none';
    if (!input.value) {
        input.placeholder = "Please enter a city";
        input.style = 'border:2px solid red';
        input.classList.add('red-placeholder')
    } else {
        
        fetch(`http://api.openweathermap.org/geo/1.0/direct?q=${input.value}&limit=1&appid=4a2039ff510af0e2c3aab64db5a5d7ab`)
        .then((respponse) => respponse.json())
            .then((data) => {
                if (data.length == 1) {
                
                    fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${data[0].lat}&lon=${data[0].lon}&appid=4a2039ff510af0e2c3aab64db5a5d7ab`)
                    .then((response) => response.json())
                    .then((wdata) => {
                        weather.innerHTML = `${Math.floor((wdata.main.temp) - 273.15)}°`;
                        input.value = '';
                    }
                    
                )
                .catch((err) => console.log(err));
                } else {
                    input.value=""
                    input.classList.add('blue-placeholder')
                    input.placeholder = "No city found";
                    input.style = 'border:2px solid blue';
            }
        
    })
    .catch((err) => console.log(err));
 }

}