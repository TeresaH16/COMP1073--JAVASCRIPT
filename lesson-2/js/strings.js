const output = document.querySelector('p');
    
    /* STEP 1: Creating Strings */

    let step1a = 'This is "a" String';
    output.textContent = step1a;
    let stepb1 = "This is a String";
    output.textContent = stepb1;
    // Note - whether you use 'single' or "double" quotes is a personal preference - try to be consistent

    /* STEP 2: Escaping Characters */
    let step2a = 'It\'s six o\' clock'; //we have to use the \ to be able to use the quote correct then the word requires it. like o'clock
    output.textContent = step2a;

    /* STEP 3: Concatenation */
    let step3a = 'Javascript';
    let step3b = 'rocks';
    output.textContent = step3a + ' ' + step3b;

    /* STEP 4: Numbers and Strings */
    let step4a = 'Faranheit' + 543;
    output.textContent = step4a + ' ' + typeof(step4a);

    // numbers can be converted to strings
    let step4c = step4b.toString();
    output.textContent = step4c + ' ' + typeof(step4c);

    // strings can be converted to numbers, too
    let step4b = Number('20') + Number('18');
    output.textContent = step4b;
    
    // and back again, if we want