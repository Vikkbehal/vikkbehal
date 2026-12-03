import React from "react";
import { Link } from "react-router";

import { PROJECTS } from "../data/projects";

const ProjectGrid = () => (
  <ul className="projects">
    {PROJECTS.map((p) => {
      const card = (
        <>
          <div className="shot">
            <img
              src={p.image}
              alt=""
              loading="lazy"
              data-scroll
              data-scroll-speed="0.02"
            />
          </div>
          <div className="projectText">
            <h3>
              {p.title}
              {!p.to && <span className="soon">Upcoming</span>}
            </h3>
            <p>{p.kind}</p>
            <p className="tags">{p.tags.join(" · ")}</p>
          </div>
        </>
      );
      return (
        <li key={p.title}>
          {p.to ? (
            <Link className="project" to={p.to}>
              {card}
            </Link>
          ) : (
            <div className="project">{card}</div>
          )}
        </li>
      );
    })}
  </ul>
);

export default ProjectGrid;
