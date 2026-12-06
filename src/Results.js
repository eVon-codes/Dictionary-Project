import React from "react";
import Meaning from "./Meaning";

export default function Results(props) {
  if (props.results && props.results.meanings?.length > 0) {
    let uniqueMeanings = props.results.meanings.filter(function (
      meaning,
      index,
      meanings
    ) {
      return (
        meanings.findIndex(
          (item) => item.partOfSpeech === meaning.partOfSpeech
        ) === index
      );
    });

    return (
      <div className="Results">
        <h2>{props.results.word}</h2>

        <p className="phonetic">{props.results.phonetic}</p>

        {uniqueMeanings.map(function (meaning, index) {
          return <Meaning key={index} meaning={meaning} />;
        })}
      </div>
    );
  } else {
    return null;
  }
}
