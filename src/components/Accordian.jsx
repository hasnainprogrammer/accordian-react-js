import { useState } from "react";

const qna = [
  {
    id: crypto.randomUUID(),
    question: "What is React?",
    answer: "React is a JavaScript library for building user interfaces.",
    reveal: false,
  },
  {
    id: crypto.randomUUID(),
    question: "What is JSX?",
    answer:
      "JSX is a syntax extension for JavaScript that lets you write HTML-like code inside React.",
    reveal: false,
  },
  {
    id: crypto.randomUUID(),
    question: "What are props in React?",
    answer:
      "Props are inputs to components. They allow data to be passed from parent to child components.",
    reveal: false,
  },
  {
    id: crypto.randomUUID(),
    question: "What is state in React?",
    answer:
      "State is a built-in object that stores dynamic data in a component and determines how the UI looks.",
    reveal: false,
  },
  {
    id: crypto.randomUUID(),
    question: "What are React hooks?",
    answer:
      "Hooks are functions like useState and useEffect that let you use state and lifecycle features in functional components.",
    reveal: false,
  },
  {
    id: crypto.randomUUID(),
    question: "What is React Router?",
    answer:
      "React Router is a library used to handle routing in React applications.",
    reveal: false,
  },
];

function Accordian() {
  const [questionsAndAnswers, setQuestionsAndAnswers] = useState(qna);

  const handleClick = (id) => {
    setQuestionsAndAnswers((prevState) => {
      return prevState.map((qna) => {
        if (qna.id === id) {
          qna.reveal = !qna.reveal;
          return qna;
        }
        qna.reveal = false;
        return qna;
      });
    });
  };

  return (
    <div className="accordian-container">
      <h2>Accordian</h2>
      {questionsAndAnswers.map((qna) => (
        <div className="accordian" key={qna.id}>
          <p className="question" onClick={() => handleClick(qna.id)}>
            {qna.question} <span className="downward-caret-icon">&#8964;</span>
          </p>
          {qna.reveal === true && <p className="answer">{qna.answer}</p>}
        </div>
      ))}
    </div>
  );
}

export default Accordian;
