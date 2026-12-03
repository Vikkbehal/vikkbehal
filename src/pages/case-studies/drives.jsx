import React from "react";

import CaseStudy from "../../components/caseStudy";
import process from "../../assets/img/case-study/uxProcess/ux-process-blue.png";
import d00 from "../../assets/img/case-study/drives/d00.jpg";
import d01 from "../../assets/img/case-study/drives/d01.jpg";
import d03 from "../../assets/img/case-study/drives/d03.jpg";
import prototype from "../../assets/img/case-study/drives/drives-flow.jpg";
import drivestc01 from "../../assets/img/case-study/drives/drivestc01.jpg";
import drivestc02 from "../../assets/img/case-study/drives/drivestc02.jpg";

const SECTIONS = [
  {
    title: "The Problem (Brief)",
    content: (
      <>
        <p>
          Tartu City History Museums, established in 1955 is the umbrella
          organisation for five museums: Tartu City Museum, Song Celebration
          Museum, KGB Cells Museum, Oskar Lots House Museum, and 19th
          Century Citizen's Museum. Together, the museums uniquely tell the
          story of Tartu focussing solely on the city and its progress
          throughout history.
        </p>
      </>
    ),
  },
  {
    title: "The Goal",
    content: (
      <>
        <p>
          Tartu City History Museums, established in 1955 is the umbrella
          organisation for five museums: Tartu City Museum, Song Celebration
          Museum, KGB Cells Museum, Oskar Lots House Museum, and 19th
          Century Citizen's Museum. Together, the museums uniquely tell the
          story of Tartu focussing solely on the city and its progress
          throughout history.
        </p>
      </>
    ),
  },
  {
    title: "Design Process",
    content: (
      <>
        <div>
          <img loading="lazy" src={process} alt="Drives: design process" />
        </div>
      </>
    ),
  },
  {
    title: "Typography and Colors",
    content: (
      <>
        <div>
          <img loading="lazy"
            src={drivestc01}
            alt="Drives: typography and colors"
          />
        </div>
        <div>
          <img loading="lazy"
            src={drivestc02}
            alt="Drives: typography and colors"
          />
        </div>
      </>
    ),
  },
  {
    title: "Wireframes",
    content: (
      <>
        <div>
          <img loading="lazy" src={prototype} alt="Drives: wireframes" />
        </div>
      </>
    ),
  },
  {
    title: "The Result",
    content: (
      <>
        <div>
          <img loading="lazy"
            src={d01}
            alt="Drives: the result"
          />
        </div>
        <div>
          <img loading="lazy"
            src={d03}
            alt="Drives: the result"
          />
        </div>
      </>
    ),
  },
];

const Drives = () => (
  <CaseStudy
    key="drives"
    number={3}
    title="Drives (Web/Mobile)"
    overview="Drives is a mobile app that allows users to place bets on NFL games in real-time. With live odds and easy-to-use interface, users can bet on various outcomes such as the next scoring drive, total yards gained, and more. Stay engaged with the game and earn rewards with Drives."
    roles={["Redesign Mobile Apps", "Frontend (React Native)", "Landing Page Design"]}
    cover={d00}
    sections={SECTIONS}
  />
);

export default Drives;
