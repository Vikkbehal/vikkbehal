import React from "react";

import Studio, { Frame, EMAIL_URL } from "../components/studio";
import ProjectGrid from "../components/projectGrid";

const LAYERS = [
  { id: "intro", label: "Intro" },
  { id: "all-work", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const Work = () => (
  <Studio layers={LAYERS}>
    <Frame id="intro" name="Intro">
      <h1>My work</h1>
      <p className="lead">
        Hello, I am <em>Vishal Behal</em>, and I take this opportunity to
        present my work to you.
      </p>
    </Frame>

    <Frame id="all-work" name="Projects">
      <h2>Selected work</h2>
      <ProjectGrid />
    </Frame>

    <Frame id="contact" name="Contact">
      <h2>Have a project in mind?</h2>
      <a className="button" href={EMAIL_URL}>
        Email me
      </a>
    </Frame>
  </Studio>
);

export default Work;
