import React from "react";
import { Card, Container } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

import Name from "./Name";
import Price from "./Price";
import Description from "./Description";
import Image from "./Image";

const firstName = "Gaius";

function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #141e30, #243b55)",
        padding: "50px 20px",
      }}
    >
      <Container>
        <h1
          style={{
            color: "white",
            textAlign: "center",
            marginBottom: "40px",
          }}
        >
          Product Showcase
        </h1>

        <Card
          style={{
            maxWidth: "500px",
            margin: "0 auto",
            border: "none",
            borderRadius: "20px",
            overflow: "hidden",
            boxShadow: "0 15px 40px rgba(0, 0, 0, 0.3)",
          }}
        >
          {firstName && <Image />}

          <Card.Body style={{ padding: "30px" }}>
            <Name />
            <Price />
            <Description />

            <button
              style={{
                background: "#141e30",
                color: "white",
                border: "none",
                padding: "12px 25px",
                borderRadius: "25px",
                marginTop: "15px",
                cursor: "pointer",
              }}
            >
              Add to Cart
            </button>
          </Card.Body>
        </Card>

        <div
          style={{
            textAlign: "center",
            color: "white",
            marginTop: "35px",
          }}
        >
          <h2>{firstName ? `Hello, ${firstName}!` : "Hello, there!"}</h2>

          {firstName && (
            <p>Welcome to the AeroPulse X1 experience 🎧</p>
          )}
        </div>
      </Container>
    </div>
  );
}

export default App;
