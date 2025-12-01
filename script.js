let input = document.getElementById("inputbox");
let buttons = document.querySelectorAll("button");

buttons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    let value = btn.innerText;
    if (value === "AC") {
      input.value = "";
      return;
    } else if (value === "DEL") {
      input.value = input.value.slice(0, -1);
    } else if (value === "=") {
      input.value = eval(input.value);
      return;
    } else {
      input.value += value;
    }
  });
});
