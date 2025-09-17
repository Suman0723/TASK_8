// Select root
const root = document.getElementById('calculator-root');

// Create calculator container
const calculator = document.createElement('div');
calculator.className = 'calculator text-center';
root.appendChild(calculator);

// Create display
const display = document.createElement('input');
display.type = 'text';
display.className = 'calculator-display form-control mb-3';
display.disabled = true;
calculator.appendChild(display);

// Button labels
const buttons = [
  '7','8','9','/',
  '4','5','6','*',
  '1','2','3','-',
  '0','.','=','+',
  '%','C'
];

// Create button grid
const btnContainer = document.createElement('div');
btnContainer.className = 'd-flex flex-wrap justify-content-center';
calculator.appendChild(btnContainer);

buttons.forEach(label => {
  const btn = document.createElement('button');
  btn.className = 'btn btn-primary calc-btn';
  btn.textContent = label;

  btn.addEventListener('click', () => {
    if(label === 'C'){
      display.value = '';
    } else if(label === '='){
      try {
        display.value = eval(display.value);
      } catch {
        alert('Invalid Expression');
      }
    } else {
      display.value += label;
    }
  });

  btnContainer.appendChild(btn);
});

// Allow only number keys from keyboard
document.addEventListener('keydown', (e) => {
  const allowed = ['0','1','2','3','4','5','6','7','8','9'];
  
  if (allowed.includes(e.key)) {
    display.value += e.key;
  } else if (['+','-','*','/','%','.','Backspace','Enter'].includes(e.key)) {
    if (e.key === 'Enter') {
      try {
        display.value = eval(display.value);
      } catch {
        alert('Invalid Expression');
      }
    }
    if (e.key === 'Backspace') {
      display.value = display.value.slice(0, -1);
    }
  } else {
    e.preventDefault();
    alert('Only numbers are allowed');
  }
});
