import React from "react";

export const EggList = (props) => {
  const eggs = props.eggs;
  console.log(eggs);
  return (
    <ul>
      {eggs.map((egg, idx) => (
        <EasterEgg key={idx} name={egg} />
      ))}
    </ul>
  );
};

export const EasterEgg = (props) => {
  return <li>{props.name}</li>;
};
