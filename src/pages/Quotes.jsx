import { useEffect, useState } from "react";

export default function Quotes() {

  const [quote, setQuote] = useState("");

  const getQuote = async () => {

    try {

      const response = await fetch(
        "https://dummyjson.com/quotes/random"
      );

      const data = await response.json();

      setQuote(data.quote);

    } catch (error) {

      console.log(error);

    }
  };

  useEffect(() => {

    getQuote();

  }, []);

  return (
    <div className="page">

      <h1 className="title">
        Daily Motivation
      </h1>

      <div className="quote-card">

        <div className="quote-icon">
          ✨
        </div>

        <p className="quote-text">
          "{quote}"
        </p>

        <button
          className="quote-btn"
          onClick={getQuote}
        >
          New Quote
        </button>

      </div>

    </div>
  );
}