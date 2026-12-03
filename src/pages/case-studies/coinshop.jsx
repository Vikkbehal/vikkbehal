import React from "react";

import CaseStudy from "../../components/caseStudy";
import process from "../../assets/img/case-study/uxProcess/ux-process-blue.png";
import csbanner from "../../assets/img/case-study/coinshop/cs-banner.jpg";
import typography from "../../assets/img/case-study/coinshop/cs-typo-color.jpg";
import cs01 from "../../assets/img/case-study/coinshop/cs01.jpg";
import cs02 from "../../assets/img/case-study/coinshop/cs02.jpg";
import cs03 from "../../assets/img/case-study/coinshop/cs03.jpg";
import userflow from "../../assets/img/case-study/userflow/coinshop.jpg";
import prototype from "../../assets/img/case-study/coinshop/coinshop-prototype.jpg";

const SECTIONS = [
  {
    title: "The Problem (Brief)",
    content: (
      <>
        <p>
          Our project aims to create a mobile application that facilitates
          buying and selling of cryptocurrencies such as Bitcoin (BTC) and
          Ethereum (ETH) in the offline market. The application will allow
          users to connect with other local buyers and sellers of
          cryptocurrencies in their area, creating a decentralized
          marketplace for peer-to-peer transactions.
        </p>
        <h3>Problem to Solve:</h3>
        <p>
          Cryptocurrencies are becoming increasingly popular, and their use
          is expanding beyond the online realm. While several online
          marketplaces exist for buying and selling cryptocurrencies, many
          people still prefer to transact in person, especially for larger
          transactions. However, finding local buyers and sellers of
          cryptocurrencies can be challenging, and there are security
          concerns when meeting strangers for such transactions.
        </p>
        <p>
          Our app aims to solve these problems by providing a platform that
          allows users to find and connect with local buyers and sellers of
          cryptocurrencies safely and securely. By creating a decentralized
          marketplace, we aim to make buying and selling cryptocurrencies in
          the offline market more accessible, efficient, and secure.
        </p>
      </>
    ),
  },
  {
    title: "The Goal",
    content: (
      <>
        <p>
          The main goal of our project is to create a user-friendly, secure,
          and decentralized mobile application that enables local buyers and
          sellers to buy and sell cryptocurrencies like BTC and ETH in the
          offline market. We aim to make it easier for people to transact in
          person, while also ensuring that they can do so safely and
          securely. In achieving this goal, we also aim to increase the
          adoption of cryptocurrencies by making them more accessible to a
          wider range of people. By creating a decentralized marketplace for
          peer-to-peer transactions, we hope to promote the use of
          cryptocurrencies as a viable alternative to traditional
          currencies, particularly for those who prefer to transact in
          person. Ultimately, we hope that our app will contribute to the
          growth and mainstream adoption of cryptocurrencies in local
          markets around the world.
        </p>
      </>
    ),
  },
  {
    title: "Design Process",
    content: (
      <>
        <div>
          <img loading="lazy" src={process} alt="Coinshop: design process" />
        </div>
      </>
    ),
  },
  {
    title: "User Flows",
    content: (
      <>
        <div>
          <img loading="lazy" src={userflow} alt="Coinshop: user flows" />
        </div>
      </>
    ),
  },
  {
    title: "Wireframes",
    content: (
      <>
        <div>
          <img loading="lazy" src={prototype} alt="Coinshop: wireframes" />
        </div>
      </>
    ),
  },
  {
    title: "Typography and Colors",
    content: (
      <>
        <div>
          <img loading="lazy" src={typography} alt="Coinshop: typography and colors" />
        </div>
      </>
    ),
  },
  {
    title: "The Result",
    content: (
      <>
        <img loading="lazy"
          src={cs01}
          alt="Coinshop: the result"
        />
        <img loading="lazy"
          src={cs02}
          alt="Coinshop: the result"
        />
        <img loading="lazy"
          src={cs03}
          alt="Coinshop: the result"
        />
      </>
    ),
  },
];

const Coinshop = () => (
  <CaseStudy
    key="coinshop"
    number={2}
    title="Coinshop (Web/Mobile)"
    overview="CoinShop is a mobile app that allows users to buy and sell cryptocurrency in offline markets. The app aims to make the process of buying and selling cryptocurrency easy and accessible for people who prefer to make transactions in person. With CoinShop, users can securely and conveniently trade various digital assets while enjoying the benefits of offline market transactions."
    roles={["Branding", "Product Design", "UI/UX", "Frontend (React Native)"]}
    cover={csbanner}
    sections={SECTIONS}
  />
);

export default Coinshop;
