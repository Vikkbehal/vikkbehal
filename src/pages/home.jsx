import React from "react";

import Studio, { Frame, EMAIL_URL } from "../components/studio";
import ProjectGrid from "../components/projectGrid";

const LAYERS = [
  { id: "intro", label: "Intro" },
  { id: "selected-work", label: "Selected work" },
  { id: "contact", label: "Contact" },
];

const Home = () => (
  <Studio layers={LAYERS}>
    <Frame id="intro" name="Intro">
      <p className="hello">Hello ● Bonjour ● Namastey</p>
      <h1>
        I’m <em>Vishal Behal</em>, a Product Designer who designs with AI,
        based in India and working worldwide.
      </h1>
      <p className="lead">
        For 10+ years I’ve designed mobile and web products, from crypto
        exchanges to workplace technology. I’m now a Product Designer at AVM
        Solutions. This year, AI has become a core part of my user research: it
        helps me synthesise interviews, spot patterns sooner and test ideas
        earlier, so more of my time goes into the decisions that need a person.
      </p>
    </Frame>

    <Frame id="selected-work" name="Selected work">
      <h2>Selected work</h2>
      <ProjectGrid />
    </Frame>

    <Frame id="contact" name="Contact">
      <h2>Let’s talk about our next project</h2>
      <a className="button" href={EMAIL_URL}>
        Email me
      </a>
    </Frame>
  </Studio>
);

export default Home;
