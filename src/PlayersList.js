import React from "react";
import players from "./players";
import Player from "./Player";

function PlayersList() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "18px",
        padding: "40px",
        backgroundColor: "#f5f6f8",
        minHeight: "100vh"
      }}
    >
      {players.map((player, index) => (
        <Player key={index} {...player} />
      ))}
    </div>
  );
}

export default PlayersList;