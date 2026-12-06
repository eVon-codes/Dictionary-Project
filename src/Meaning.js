import React from "react";
import "./Meaning.css";

export default function Meaning(props) {
  return (
    <div className="Meaning">
      <h3>{props.meaning.partOfSpeech}</h3>

      <p className="definition">{props.meaning.definition}</p>

      {props.meaning.example && (
        <p className="example">{props.meaning.example}</p>
      )}

      {props.meaning.synonyms?.length > 0 && (
        <div className="synonyms">
          <strong>Synonyms: </strong>
          {props.meaning.synonyms.join(", ")}
        </div>
      )}

      {props.meaning.antonyms?.length > 0 && (
        <div className="antonyms">
          <strong>Antonyms: </strong>
          {props.meaning.antonyms.join(", ")}
        </div>
      )}
    </div>
  );
}
