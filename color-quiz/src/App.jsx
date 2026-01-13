import { useState } from "react";
import "./App.css";

const genRandomColor = () => {
  const digits = [
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "A",
    "B",
    "C",
    "D",
    "E",
    "F",
  ];
  const color = Array(6)
    .fill("")
    .map(() => digits[Math.floor(Math.random() * digits.length)])
    .join("");
  return "#" + color;
};
const startQuiz = () => {
  const mainSelectedColor = genRandomColor();
  return {
    color: mainSelectedColor,
    questions: [
      mainSelectedColor,
      genRandomColor(),
      genRandomColor(),
      genRandomColor(),
    ].sort(() => Math.random() - 0.5),
  };
};
function App() {
  const [{ color, questions }, setColor] = useState(startQuiz);
  const [userAnswer, setUserAnswer] = useState(null);

  return (
    <main className="flex items-center justify-center flex-col gap-10">
      <div
        className="size-96 rounded-lg"
        style={{
          backgroundColor: color,
        }}
      />
      <div className="flex items-center gap-4">
        {questions.map((colorItem, idx) => (
          <button
            className="size-20 cursor-pointer border flex items-center justify-center rounded-lg bg-gray-100 border-gray-300 shadow"
            key={idx}
            onClick={() => {
              if (colorItem === color) {
                setColor(startQuiz);
                setUserAnswer("correct");
              } else {
                setUserAnswer("wrong");
              }
            }}
          >
            {colorItem}
          </button>
        ))}
      </div>
      {userAnswer && (
        <p
          className={`text-xl capitalize font-semibold ${
            userAnswer === "correct" ? "text-green-500" : "text-red-500"
          }`}
        >
          {userAnswer}
        </p>
      )}
    </main>
  );
}

export default App;
