function init() {
  //var
  let input = ''
  let result = ''
  //consts
  const display = document.querySelector(".display");
  const buttons = document.querySelectorAll('.button');
  //functions
  function displayRes() {
    result = eval(input)
    display.textContent = result;
    console.log(result)
  }
  function clear() {
    input = ''
    display.innerText = ''
  }
  buttons.forEach((button) => {
    button.addEventListener('click', (event) => {
      const value = event.target.innerText;
      if (value !== '=' && value !== 'C') {
        display.innerText += value
        input += value
        console.log(input)
      }
      if (value === 'C') {
        clear()
      }
      if (value === '=') {
        displayRes()
      }
    });
  });

}
document.addEventListener('DOMContentLoaded', init)