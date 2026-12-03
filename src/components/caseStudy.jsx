import React from "react";
import { Link } from "react-router";

import Studio, { Frame } from "./studio";

// Order of the case studies, used for the previous / next links.
const STUDIES = [
  { path: "/casestudy/01", name: "Coinmax" },
  { path: "/casestudy/02", name: "Coinshop" },
  { path: "/casestudy/03", name: "Drives" },
  { path: "/casestudy/04", name: "Coinshift" },
];

const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-");

const CaseStudy = ({ number, title, overview, roles, cover, sections }) => {
  const layers = [
    { id: "overview", label: "Overview" },
    ...sections.map((s) => ({ id: slug(s.title), label: s.title })),
  ];
  const previous = STUDIES[number - 2];
  const next = STUDIES[number];

  return (
    <Studio layers={layers}>
      <Frame id="overview" name="Overview">
        <Link className="back" to="/work">
          ← All work
        </Link>
        <h1>{title}</h1>
        <p className="lead">{overview}</p>
        <ul className="roles" aria-label="My role">
          {roles.map((role) => (
            <li key={role}>{role}</li>
          ))}
        </ul>
        {cover && <img className="cover" src={cover} alt={`${title} cover`} />}
      </Frame>

      {sections.map((s) => (
        <Frame key={s.title} id={slug(s.title)} name={s.title}>
          <h2>{s.title}</h2>
          <div className="prose">{s.content}</div>
        </Frame>
      ))}

      <nav className="studyNav" aria-label="Case studies">
        {previous ? (
          <Link to={previous.path}>← {previous.name}</Link>
        ) : (
          <span />
        )}
        {next ? <Link to={next.path}>{next.name} →</Link> : <span />}
      </nav>
    </Studio>
  );
};

export default CaseStudy;
