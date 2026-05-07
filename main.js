const summaryContainer = document.querySelector('#summary-general');



const summaryList = async () => {
    try{
        const res = await fetch('data.json');
        const data = await res.json();
        console.log(data);

        data.forEach(element => {
            summaryContainer.innerHTML += `
                <div class="summary__container">
                <img 
                    class="summary__icon"
                    src=${element.icon} 
                    alt="icon of summary"
                >
                <p class="summary__item summary__item--${element.category}">${element.category}</p>

                <p class="summary__of100">
                    <span class="summary__score">${element.score}</span>
                    / 100
                </p>
                </div>
            `
        });
    }
    catch (error){
        console.error(error);
    }
}

summaryList();