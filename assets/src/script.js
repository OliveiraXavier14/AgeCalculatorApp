const birthdayForm = document.querySelector('#birthday-form');

birthdayForm.addEventListener('submit', function(e){
    e.preventDefault();

    const dayWarning = document.querySelector('.day-warning');
    const monthWarning = document.querySelector('.month-warning');
    const yearWarning = document.querySelector('.year-warning');

    const yearInput = document.querySelector('#year-input');
    const monthInput = document.querySelector('#month-input');
    const dayInput = document.querySelector('#day-input');
    
    const yearLabel = document.querySelector('#year-label');
    const monthLabel = document.querySelector('#month-label');
    const dayLabel = document.querySelector('#day-label');

    //To be able to get the values in numbers and make calculations
    const day = Number(dayInput.value.trim());
    const month = Number(monthInput.value.trim());
    const year = Number(yearInput.value.trim());

    //To be able to check the value length
    const dayString = dayInput.value.trim();
    const monthString = monthInput.value.trim();
    const yearString = yearInput.value.trim();

    // To validate all fields at once
    let hasError = false;

    // DAY VALIDATION
    if(dayString.length === 0 || dayString.length > 2 || day > 31 || day < 1){
        dayInput.classList.add('invalid-border');
        dayLabel.classList.add('invalid-color');
        dayWarning.style.display = 'block';
        hasError = true;
    } else {
        dayInput.classList.remove('invalid-border');
        dayLabel.classList.remove('invalid-color');
        dayWarning.style.display = 'none';
    }

    // MONTH VALIDATION
    if(month === 0 || month > 12){
        monthInput.classList.add('invalid-border');
        monthLabel.classList.add('invalid-color');
        monthWarning.style.display = 'block';
        hasError = true;
    } else {
        monthInput.classList.remove('invalid-border');
        monthLabel.classList.remove('invalid-color');
        monthWarning.style.display = 'none';
    }

    // YEAR VALIDATION
    const currentDate = new Date();
    const birthdayDate = new Date(year, month - 1, day);

    if(yearString.length !== 4 || year < 1000){
        yearInput.classList.add('invalid-border');
        yearLabel.classList.add('invalid-color');
        yearWarning.innerHTML = 'Must be a valid year';
        yearWarning.style.display = 'block';
        hasError = true;
    } else if (birthdayDate > currentDate){
        yearInput.classList.add('invalid-border');
        yearLabel.classList.add('invalid-color');
        yearWarning.innerHTML = 'Must be in the past';
        yearWarning.style.display = 'block';
        hasError = true;
    } else {
        yearInput.classList.remove('invalid-border');
        yearLabel.classList.remove('invalid-color');
        yearWarning.style.display = 'none';
    }

    // FEBRUARY VALIDATION
    if(!hasError && month === 2){
        const isLeapYear = (year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)); // Leap year (Ano Bisexto) check
        const maxDayInFeb = isLeapYear ? 29 : 28; // if leap year (ano bisexto), feb has 29 days
        if (day > maxDayInFeb) {
            dayInput.classList.add('invalid-border');
            dayLabel.classList.add('invalid-color');
            dayWarning.style.display = 'block';
            hasError = true;
        }
    }

    // 30-DAY MONTHS VALIDATION
    if(!hasError && [4,6,9,11].includes(month) && day > 30){ // Months with 30 days: April, June, September, November
        dayInput.classList.add('invalid-border');
        dayLabel.classList.add('invalid-color');
        dayWarning.innerHTML = 'Must be a valid date';  
        dayWarning.style.display = 'block'; 
        monthInput.classList.add('invalid-border');
        monthLabel.classList.add('invalid-color');
        yearInput.classList.add('invalid-border');
        yearLabel.classList.add('invalid-color');
        
        hasError = true;
    } else {
        dayWarning.innerHTML = 'Must be a valid day';  
        monthInput.classList.remove('invalid-border');
        monthLabel.classList.remove('invalid-color');
        yearInput.classList.remove('invalid-border');
        yearLabel.classList.remove('invalid-color');
    }

    if(hasError) return; // If hasError = true, stop the execution here

    // ...existing code for result calculation...
    const yearsResultInput = document.querySelector('#year-result');
    const monthsResultInput = document.querySelector('#month-result');
    const daysResultInput = document.querySelector('#day-result');
    
    function calculateAge(){
        let years = currentDate.getFullYear() - birthdayDate.getFullYear();
        let months = currentDate.getMonth() - birthdayDate.getMonth();
        let days = currentDate.getDate() - birthdayDate.getDate();

        if (days < 0){
            //If days are negative, we borrow days from the previous month
            months --;
            //To know how many days were in the previous month
            const daysInPrevMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 0);
            //Adding the days in the previous month to the negative days to get the correct number of days
            days += daysInPrevMonth.getDate();
        }

        if (months < 0){
            //If months are negative, we borrow months from the previous year
            years --;
            //Adding 12 months to the negative months to get the correct number of months
            months += 12;
        }

        yearsResultInput.innerHTML = years; 
        monthsResultInput.innerHTML = months;
        daysResultInput.innerHTML = days;

        console.log(`Years: ${years}, Months: ${months}, Days: ${days}`);
    }

    return calculateAge();
})