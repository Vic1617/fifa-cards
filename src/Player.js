import React from "react";
import Card from "react-bootstrap/Card";

function Player({ name, team, nationality, jerseyNumber, age, image }) {
  return (
    <Card
      style={{
        width: "20rem",
        margin: "16px",
        borderRadius: "16px",
        overflow: "hidden",
        border: "none",
        boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
        backgroundColor: "#ffffff"
      }}
    >
      <Card.Img
        src={image}
        style={{
          height: "240px",
          objectFit: "cover"
        }}
      />

      <Card.Body style={{ padding: "18px" }}>
        <div
          style={{
            fontSize: "11px",
            letterSpacing: "2px",
            color: "#666",
            marginBottom: "6px"
          }}
        >
          FOOTBALL PLAYER
        </div>

        <Card.Title style={{ fontSize: "18px", fontWeight: "700" }}>
          {name}
        </Card.Title>

        <div style={{ fontSize: "14px", color: "#444" }}>{team}</div>

        <div style={{ fontSize: "13px", marginTop: "10px", color: "#555" }}>
          Nationality: {nationality}
        </div>

        <div style={{ fontSize: "13px", color: "#555" }}>
          Jersey: {jerseyNumber}
        </div>

        <div style={{ fontSize: "13px", color: "#555" }}>
          Age: {age}
        </div>
      </Card.Body>
    </Card>
  );
}

export default Player;