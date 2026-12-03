import React from "react";

import Studio, { Frame } from "../components/studio";
import * as logos from "../assets/img/companyIcon";

const LAYERS = [
  { id: "intro", label: "Intro" },
  { id: "worked-with", label: "Worked with" },
  { id: "work-history", label: "Experience" },
  { id: "studies", label: "Education" },
];

const COMPANIES = [
  ["Coinshift", logos.Coinshift],
  ["Coinshop", logos.Coinshop],
  ["Coinmax", logos.Coinmax],
  ["Techalpha", logos.Techalpha],
  ["Fortis Forma", logos.FortisForma],
  ["Drives", logos.Drives],
  ["Peercoin", logos.Peercoin],
  ["Vevsa", logos.Vevsa],
  ["Iterative", logos.Iterative],
  ["Cyber", logos.Cyber],
  ["Max", logos.Max],
];

const EXPERIENCE = [
  {
    company: "AVM Solutions",
    position: "Product Designer",
    period: "Jun 2026 - Present",
  },
  {
    company: "AVM Solutions",
    position: "User Experience Designer",
    period: "Sep 2023 - Jun 2026",
  },
  {
    company: "Coinshift",
    position: "UI Designer",
    period: "Mar 2022 - Oct 2022",
    points: [
      "Designed empty states that give clear, helpful guidance on dashboards and across products.",
      "Redesigned the landing page to improve user satisfaction and conversion.",
      "Contributed to the dashboard redesign.",
      "Created social media graphics and pitch decks for VPs.",
    ],
  },
  {
    company: "Coinshop",
    position: "Product Designer",
    period: "Oct 2019 - Mar 2022",
    points: [
      "Led end-to-end product design, from first concept to final delivery.",
      "Designed three Android and iOS apps, an admin dashboard and a landing page.",
      "Used user research and prototyping to shape intuitive, engaging experiences.",
      "Worked with cross-functional teams to turn designs into shipped products.",
    ],
  },
  {
    company: "Bittmax",
    position: "UI / UX Designer",
    period: "Mar 2018 - Mar 2022",
    points: [
      "Led UI/UX design across several products.",
      "Designed a cryptocurrency exchange for the web and a mobile trading platform.",
      "Designed a wallet app for Monero.",
      "Developed app UI in React Native.",
    ],
  },
  {
    company: "SNA Power - Software and Technology",
    position: "Web Designer",
    period: "Jul 2017 - Mar 2018",
    points: [
      "Designed and built websites on WordPress.",
      "Gathered client requirements and shaped solutions around them.",
      "Managed web and mobile design projects through to delivery, on deadline.",
    ],
  },
  {
    company: "1neclick Online Pvt Ltd",
    position: "Web Designer",
    period: "Jan 2016 - Jul 2017",
    points: [
      "Led design for branding, web and mobile app projects.",
      "Created and optimised fast landing pages and Android apps.",
      "Worked with HTML, CSS and Sass, with foundational JavaScript and jQuery.",
    ],
  },
];

const EDUCATION = [
  {
    company: "BCA (Bachelor of Computer Application)",
    period: "Apr 2011 - Jul 2014",
    text: "A three-year undergraduate program that focuses on computer science, programming languages, database management, and web development, providing a strong foundation in computer applications.",
  },
  {
    company: "High School",
    period: "2010",
    text: "I completed high school with Physics, Chemistry, and Mathematics.",
  },
];

const Timeline = ({ items }) => (
  <ol className="timeline">
    {items.map((item) => (
      <li key={`${item.company} ${item.period}`}>
        <h3>{item.company}</h3>
        <p className="meta">
          {[item.position, item.period].filter(Boolean).join(" · ")}
        </p>
        {item.text && <p className="body">{item.text}</p>}
        {item.points && (
          <ul className="body">
            {item.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
      </li>
    ))}
  </ol>
);

const About = () => (
  <Studio layers={LAYERS}>
    <Frame id="intro" name="Intro">
      <h1>About me</h1>
      <p className="lead">
        My name is <em>Vishal Behal</em>. I’m a UX Designer based in India,
        available worldwide.
      </p>
    </Frame>

    <Frame id="worked-with" name="Worked with">
      <h2>Brands and companies I’ve worked with</h2>
      <ul className="companies">
        {COMPANIES.map(([name, logo]) => (
          <li key={name}>
            <img src={logo} alt={name} loading="lazy" />
          </li>
        ))}
      </ul>
    </Frame>

    <Frame id="work-history" name="Experience">
      <h2>Work experience</h2>
      <Timeline items={EXPERIENCE} />
    </Frame>

    <Frame id="studies" name="Education">
      <h2>Education</h2>
      <Timeline items={EDUCATION} />
    </Frame>
  </Studio>
);

export default About;
