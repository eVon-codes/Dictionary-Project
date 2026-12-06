import React, { useState } from "react";
import "./Dictionary.css";
import axios from "axios";
import Results from "./Results";

export default function Dictionary() {
  let [keyword, setKeyword] = useState("");
  let [results, setResults] = useState(null);

  function handleResponse(response) {
    setResults(response.data);
  }

  function search(event) {
    event.preventDefault();

    let apiKey = "13o2bcb26t4d3e95f87ea28b60545401";
    let apiUrl = `https://api.shecodes.io/dictionary/v1/define?word=${encodeURIComponent(
      keyword
    )}&key=${apiKey}`;

    axios.get(apiUrl).then(handleResponse);
  }

  function handleKeywordChange(event) {
    setKeyword(event.target.value);
  }

  return (
    <div className="Dictionary">
      <header>
        <h1>Dictionary</h1>
        <p>What word do you want to look up?</p>
      </header>

      <form onSubmit={search}>
        <input
          type="search"
          onChange={handleKeywordChange}
          autoFocus={true}
          placeholder="Search..."
        />

        <button type="submit">Search</button>
      </form>

      <Results results={results} />
    </div>
  );
}
