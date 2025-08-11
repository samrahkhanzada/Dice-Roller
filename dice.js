function rollDice() {
  let result = document.getElementById("result");
  let roll = Math.floor(Math.random() * 6);
  let diceFaces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

  // Add roll animation
  result.classList.add("roll-anim");
  
  setTimeout(() => {
    result.innerHTML = diceFaces[roll];
    result.classList.remove("roll-anim");
  }, 400);
}
