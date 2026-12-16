import React, { useMemo } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../store";
import { Button } from "@contentstack/venus-components";
import { useNavigate } from "react-router-dom";

const Home: React.FC = () => {
  const homePageData = useSelector(
    (state: RootState) => state.main.homePageData
  );
  const navigate = useNavigate();

  const memoizedHomePageData = useMemo(() => homePageData, [homePageData]);

  const home = memoizedHomePageData?.sections?.[0]?.home;

  const styleAlternateWords = (text: string) => {
    return text
      .split(" ")
      .map((char, index) =>
        index % 2 === 1 ? (
          <span className="italic" key={index}>
            {char}
          </span>
        ) : (
          char
        )
      )
      .reduce(
        (acc, curr) => (
          <>
            {acc} {curr}
          </>
        ),
        <></>
      );
  };

  if (!home) {
    return (
      <div className="home-page" style={{ padding: "40px", textAlign: "center" }}>
        <h2>No homepage content found.</h2>
        <p>Please verify that your homepage entry is published in Contentstack.</p>
      </div>
    );
  }

  const hero_section = home.hero_section;

  return (
    <div className="home-page">
      <div className="hero-section">
        {hero_section?.banner?.url && (
          <div className="hero-banner">
            <img src={hero_section.banner.url} alt="Hero Banner" />
          </div>
        )}
        <div className="hero-content">
          <h1>{styleAlternateWords(hero_section?.heading || "")}</h1>
          <p>{hero_section?.description}</p>
          <Button
            size="large"
            className="cta-button"
            onClick={() => {
              navigate(hero_section?.primary_cta ?? "");
            }}
          >
            View Our Menu
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Home;
