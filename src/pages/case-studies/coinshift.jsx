import React from "react";

import CaseStudy from "../../components/caseStudy";
import {
  Splash,
  Content,
  One,
  Brandmark,
  Safespace,
  Two,
  Three,
  Four,
  Five,
  Six,
  PrimaryColor,
  Colorpalette,
  Font1,
  Font2,
  Thumbnail,
  Icons1,
  Icons2,
  Icons3,
  Logo,
  Logobw,
  BCard,
  Env,
  Outro,
} from "../../assets/img/case-study/coinshift";

const SECTIONS = [
  {
    title: "Brand guidelines",
    content: (
      <>
          <img loading="lazy" src={Splash} alt="Coinshift brand guidelines, page 1" />
          <img loading="lazy" src={Content} alt="Coinshift brand guidelines, page 2" />
          <img loading="lazy" src={One} alt="Coinshift brand guidelines, page 3" />
          <img loading="lazy" src={Brandmark} alt="Coinshift brand guidelines, page 4" />
          <img loading="lazy" src={Safespace} alt="Coinshift brand guidelines, page 5" />
          <img loading="lazy" src={Two} alt="Coinshift brand guidelines, page 6" />
          <img loading="lazy" src={PrimaryColor} alt="Coinshift brand guidelines, page 7" />
          <img loading="lazy" src={Colorpalette} alt="Coinshift brand guidelines, page 8" />
          <img loading="lazy" src={Three} alt="Coinshift brand guidelines, page 9" />
          <img loading="lazy" src={Font1} alt="Coinshift brand guidelines, page 10" />
          <img loading="lazy" src={Font2} alt="Coinshift brand guidelines, page 11" />
          <img loading="lazy" src={Four} alt="Coinshift brand guidelines, page 12" />
          <img loading="lazy" src={Logo} alt="Coinshift brand guidelines, page 13" />
          <img loading="lazy" src={Logobw} alt="Coinshift brand guidelines, page 14" />
          <img loading="lazy" src={Thumbnail} alt="Coinshift brand guidelines, page 15" />
          <img loading="lazy" src={Five} alt="Coinshift brand guidelines, page 16" />
          <img loading="lazy" src={Icons1} alt="Coinshift brand guidelines, page 17" />
          <img loading="lazy" src={Icons2} alt="Coinshift brand guidelines, page 18" />
          <img loading="lazy" src={Icons3} alt="Coinshift brand guidelines, page 19" />
          <img loading="lazy" src={Six} alt="Coinshift brand guidelines, page 20" />
          <img loading="lazy" src={BCard} alt="Coinshift brand guidelines, page 21" />
          <img loading="lazy" src={Env} alt="Coinshift brand guidelines, page 22" />
          <img loading="lazy" src={Outro} alt="Coinshift brand guidelines, page 23" />
      </>
    ),
  },
];

const Coinshift = () => (
  <CaseStudy
    key="coinshift"
    number={4}
    title="Coinshift (Brand Guidelines)"
    overview="Coinshift requires brand guidelines to establish consistency across all marketing materials. This project will define the brand's visual and messaging standards to ensure a cohesive and recognizable identity."
    roles={["Brand Guidelines", "UI Designer", "Graphic Designer"]}
    sections={SECTIONS}
  />
);

export default Coinshift;
