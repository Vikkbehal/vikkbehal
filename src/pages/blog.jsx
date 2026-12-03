import React from "react";
import { Link } from "react-router";

import Studio, { Frame } from "../components/studio";

const LAYERS = [{ id: "reads", label: "Reads" }];

const Blog = () => (
  <Studio layers={LAYERS}>
    <Frame id="reads" name="Reads">
      <h1>Reads</h1>
      <p className="lead">Stay tuned for an exciting new UX blog.</p>
      <p className="actions">
        <Link className="button" to="/work">
          See my work
        </Link>
      </p>
    </Frame>
  </Studio>
);

export default Blog;
