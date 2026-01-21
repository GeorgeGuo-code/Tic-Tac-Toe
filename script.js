const Buttons = Array.from(document.querySelectorAll(".button")); // 将 NodeList 转换为数组
const start = document.querySelector("button");
const player1 = document.querySelector(".player1");
const player2 = document.querySelector(".player2");

const Controller = (function(){

  let player1Score = 0; 
  let player2Score = 0;
  let step = 0;  // Decide who to go next.

  let listenerAddedArray = Array(Buttons.length).fill(false);  // Decide whether to add eventListener
  let stepOfPlayer1 = [0, 0, 0, 0, 0, 0, 0, 0, 0];  // Player1's steps
  let stepOfPlayer2 = [0, 0, 0, 0, 0, 0, 0, 0, 0];  // Player2's steps

  const showImage = (Image) => {
    if (step % 2 == 0) {
      Image.src = './O.png';
      Image.style.width = '100px';
      Image.style.height = '100px';
    } else {
      Image.src = './X.png';
      Image.style.width = '100px';
      Image.style.height = '100px';
    }
    step++;
  }

  // 事件处理函数
  function handleButtonClick(event) {
    const button = event.currentTarget;
    const img = document.createElement("img");
    button.appendChild(img);
    Controller.showImage(img);

    if (step % 2 == 0) {
      stepOfPlayer1[Buttons.indexOf(button)] = 1;
    } else {
      stepOfPlayer2[Buttons.indexOf(button)] = 1;
    }

    judgeWinner();
  }

  const reset = () => {
    stepOfPlayer1.fill(0);
    stepOfPlayer2.fill(0);
    step = 0;

    Buttons.forEach((button, index) => {
      const img = button.querySelector('img');
      if (img) {
        img.remove(); // Remove existing image
      }

      // Remove event listeners manually
      if (listenerAddedArray[index]) {
        button.removeEventListener("click", handleButtonClick);
      }

      // Add event listener for each button
      button.addEventListener("click", handleButtonClick);

      listenerAddedArray[index] = true; // Mark event listener as added
    });
  }

  // Function to check if a player has won
  function judgeWinner() {
    // Check rows
    for (let i = 0; i < 3; i++) {
      if (stepOfPlayer1[i * 3] && stepOfPlayer1[i * 3 + 1] && stepOfPlayer1[i * 3 + 2]) {
        player1Score++;
        player1.textContent = `Player1: ${player1Score}`;
        reset(); // Reset the game after a win
        return; // End the function as game is won
      }
      if (stepOfPlayer2[i * 3] && stepOfPlayer2[i * 3 + 1] && stepOfPlayer2[i * 3 + 2]) {
        player2Score++;
        player2.textContent = `Player2: ${player2Score}`;
        reset(); // Reset the game after a win
        return; // End the function as game is won
      }
    }

    // Check columns
    for (let i = 0; i < 3; i++) {
      if (stepOfPlayer1[i] && stepOfPlayer1[i + 3] && stepOfPlayer1[i + 6]) {
        player1Score++;
        player1.textContent = `Player1: ${player1Score}`;
        reset(); // Reset the game after a win
        return;
      }
      if (stepOfPlayer2[i] && stepOfPlayer2[i + 3] && stepOfPlayer2[i + 6]) {
        player2Score++;
        player2.textContent = `Player2: ${player2Score}`;
        reset(); // Reset the game after a win
        return;
      }
    }

    // Check diagonals
    if (stepOfPlayer1[0] && stepOfPlayer1[4] && stepOfPlayer1[8]) {
      player1Score++;
      player1.textContent = `Player1: ${player1Score}`;
      reset(); // Reset the game after a win
      return;
    }
    if (stepOfPlayer2[0] && stepOfPlayer2[4] && stepOfPlayer2[8]) {
      player2Score++;
      player2.textContent = `Player2: ${player2Score}`;
      reset(); // Reset the game after a win
      return;
    }
    if (stepOfPlayer1[2] && stepOfPlayer1[4] && stepOfPlayer1[6]) {
      player1Score++;
      player1.textContent = `Player1: ${player1Score}`;
      reset(); // Reset the game after a win
      return;
    }
    if (stepOfPlayer2[2] && stepOfPlayer2[4] && stepOfPlayer2[6]) {
      player2Score++;
      player2.textContent = `Player2: ${player2Score}`;
      reset(); // Reset the game after a win
      return;
    }
  }

  return {
    showImage,
    reset,
  }

})();


start.addEventListener("click",()=>{
  Controller.reset();
  start.textContent = "Restart"
})

