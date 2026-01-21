import React from "react";
import Typewriter from "typewriter-effect";

function Type() {
  return (
    <Typewriter
      options={{
        strings: [
            "B.Tech CSE Student",
            "Web Developer",
            "UI/UX & Design Enthusiast",
            "Startup & Tech Explorer",
          ],
        autoStart: true,
        loop: true,
        deleteSpeed: 50,
      }}
    />
  );
}

export default Type;
