import React, { useState } from "react";
import Card from "../Card/Card";
import "./Grid.css";
import { toast } from "react-toastify";
function isWinner(board, symbol) {
  if (board[0] == board[1] && board[1] == board[2] && board[2] == symbol) {
    return symbol;
  }
  if (board[3] == board[4] && board[4] == board[5] && board[5] == symbol) {
    return symbol;
  }
  if (board[6] == board[7] && board[7] == board[8] && board[8] == symbol) {
    return symbol;
  }
  if (board[0] == board[3] && board[3] == board[6] && board[6] == symbol) {
    return symbol;
  }
  if (board[1] == board[4] && board[4] == board[7] && board[7] == symbol) {
    return symbol;
  }
  if (board[2] == board[5] && board[5] == board[8] && board[8] == symbol) {
    return symbol;
  }
  if (board[0] == board[4] && board[4] == board[8] && board[8] == symbol) {
    return symbol;
  }
  if (board[2] == board[4] && board[4] == board[6] && board[6] == symbol) {
    return symbol;
  }

  return null;
}

export default function Grid({ numOfCards }) {
  const [turn, setTurn] = useState(false);
  const [board, setBoard] = useState(Array(numOfCards).fill(""));
  const [winner, setWinner] = useState(null);

  function Play(index) {
  if (board[index] !== "" || winner) return; // Prevent overriding or playing after game over

  const updatedBoard = [...board];
  updatedBoard[index] = turn ? "O" : "X";

  const win = isWinner(updatedBoard, turn ? "O" : "X");

  if (win) {
    setWinner(win);
    toast.success(`Wow you win!, ${win} ! congratulations`);
  } else if (!updatedBoard.includes("")) {
    // No empty cells & no winner => TIE
    setWinner("Tie");
    toast.info("It's a Tie Game!");
  }

  setBoard(updatedBoard);
  setTurn(!turn);
}


  function reset(){
    setBoard(Array(numOfCards).fill(""))
    setWinner(null)
    setTurn(true)
  }
  return (
    <>
      
        <div>
            {winner &&
            (
                <div>
             <h1 className="heading"> {winner =="Tie" ?"Oops !no one wins" : `Winner is ${winner}`}</h1>
            <button
            
            className="reset"
            onClick={reset}>Reset</button>
            </div>
            )
            }
        </div>
      
      <h1 className="heading"> Current Turn: {turn ? "O" : "X"} </h1>
      <div className="grid">
        {board.map((ele, idx) => {
          return (
            <Card
              key={idx}
              index={idx}
              play={() => Play(idx)}
              player={ele}
              turn={turn}
              setTurn={setTurn}
            />
          );
        })}
      </div>
    </>
  );
}
