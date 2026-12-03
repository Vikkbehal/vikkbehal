import React from "react";

import CaseStudy from "../../components/caseStudy";
import process from "../../assets/img/case-study/uxProcess/ux-process-blue.png";
import cm1 from "../../assets/img/case-study/coinmax1.png";
import typography from "../../assets/img/case-study/typo/cm-type-color.jpg";
import userflow from "../../assets/img/case-study/userflow/coinmax.png";
import cm01 from "../../assets/img/case-study/coinmax/cm01.jpg";
import cm02 from "../../assets/img/case-study/coinmax/cm02.jpg";
import cm04 from "../../assets/img/case-study/coinmax/cm04.jpg";
import cm05 from "../../assets/img/case-study/coinmax/cm05.jpg";

const SECTIONS = [
  {
    title: "The Problem (Brief)",
    content: (
      <>
        <p>Coinmax is a crypto project that requires the development of a mobile app for both iOS and Android platforms. The app should complement the existing design of the Coinmax crypto exchange, ensuring a consistent brand experience for users.</p>
        <ul>
          <li>The primary goal of the mobile app is to provide users with a seamless trading experience. Users should be able to buy and sell cryptocurrencies, track their portfolio, view real-time market data, and manage their account directly from their mobile device.</li>
          <li>To achieve this, the mobile app should feature an intuitive interface that is easy to use and navigate. It should also include all the essential trading tools and features that users need to make informed decisions, such as order types, price charts, and historical data.</li>
          <li>The app should also be secure and reliable, with built-in security features such as two-factor authentication and encryption to protect user data and prevent unauthorized access.</li>
          <li>In addition to the mobile app, Coinmax also requires a redesign of its web app. However, this redesign should not be a complete overhaul of the existing design. Instead, the web app should be updated with a modern, fresh look that aligns with the mobile app's design language.</li>
          <li>Overall, the Coinmax mobile app and web app should provide users with a seamless, secure, and reliable trading experience that meets their needs and expectations.</li>
        </ul>
      </>
    ),
  },
  {
    title: "The Goal",
    content: (
      <>
        <p>The design goal for the Coinmax crypto project is to create a user-friendly and visually appealing mobile app that complements the existing design of the crypto exchange and provides a seamless trading experience for users. Additionally, the redesign of the web app should update the visual design while maintaining consistency with the mobile app and existing exchange design. The design should prioritize ease of use, security, and reliability to ensure user satisfaction and trust in the platform.</p>
      </>
    ),
  },
  {
    title: "Design Process",
    content: (
      <>
        <div>
          <img loading="lazy" src={process} alt="Coinmax: design process" />
        </div>
      </>
    ),
  },
  {
    title: "User Flows",
    content: (
      <>
        <div>
          <img loading="lazy" src={userflow} alt="Coinmax: user flows" />
        </div>
      </>
    ),
  },
  {
    title: "Typography and Colors",
    content: (
      <>
        <div>
          <img loading="lazy" src={typography} alt="Coinmax: typography and colors" />
        </div>
      </>
    ),
  },
  {
    title: "The Result",
    content: (
      <>
        <img loading="lazy"
          src={cm01}
          alt="Coinmax: the result"
        />
        <img loading="lazy"
          src={cm02}
          alt="Coinmax: the result"
        />
        <img loading="lazy"
          src={cm04}
          alt="Coinmax: the result"
        />
        <img loading="lazy"
          src={cm05}
          alt="Coinmax: the result"
        />
      </>
    ),
  },
];

const Coinmax = () => (
  <CaseStudy
    key="coinmax"
    number={1}
    title="Coinmax (Web/Mobile)"
    overview="CoinMax is a crypto exchange project offering a user-friendly platform to buy, sell and trade digital assets. They aim to provide competitive pricing, high security, and excellent customer support. With a user-friendly interface and strong infrastructure, they aim to become a leading exchange for both novice and advanced users."
    roles={["Branding", "Product Design", "UI/UX", "Frontend (React Native)"]}
    cover={cm1}
    sections={SECTIONS}
  />
);

export default Coinmax;
