import React from "react";
import { Link } from "react-router";

import Studio, { Frame } from "./studio";
import notFound from "../assets/img/404.png";

const LAYERS = [{ id: "not-found", label: "404" }];

const PageNotFound = () => (
  <Studio layers={LAYERS}>
    <Frame id="not-found" name="404">
      <img className="notFoundArt" src={notFound} alt="" />
      <h1>404</h1>
      <p className="lead">Shucks… I can’t seem to find that page.</p>
      <p className="actions">
        <Link className="button" to="/">
          Back to home
        </Link>
      </p>
    </Frame>
  </Studio>
);

export default PageNotFound;
