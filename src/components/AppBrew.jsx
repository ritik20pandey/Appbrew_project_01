import React, { useState } from "react";
import "./AppBrew.css";
import advantagesone from "../assets/advantagesone.avif";
import advantagestwo from "../assets/advantagestwo.webp";
import advantagesthree from "../assets/advantagesthree.avif";
import advantagesfour from "../assets/advantagesfour.webp";
import { FaStar } from "react-icons/fa";

const advantagesData = [
  {
    id: 1,
    title: "Personalisation",
    details:
      "Every interaction is a chance to show your customers you care. Appbrew’s personalisation lets you do exactly that.",
    image: advantagesone,
    // New: Buttons structured in lines
    buttons: [
      ["Dynamic banner positioning", "Geographic personalisation"],
      ["Custom offers with Shopify tags"],
    ],
  },
  {
    id: 2,
    title: "Conversion Rate",
    details:
      "Get more money for the dollar by building a conversion-focused mobile experience for your users.",
    image: advantagestwo,
    buttons: [
      ["Express Checkout", "Abandoned Cart Push"],
      ["Products filters for search & discovery"],
      ["Product Recommendations", "Content rich PDP"],
    ],
  },
  {
    id: 3,
    title: "Average Order Value",
    details:
      "Conversions increase when users have great experiences. Apps built on Appbrew are refined to have a truly native mobile experience from signup to checkout.",
    image: advantagesthree,
    buttons: [["App Only Discounts", "Cart Progress", "Gift With Purchase"]],
  },
  {
    id: 4,
    title: "Lifetime Value",
    details:
      "Turn your first-time customers into loyal fans by giving them an outstanding post purchase experience.",
    image: advantagesfour,
    buttons: [
      ["Loyalty Rewards", "Product Subscription", "Push Notifications"],
    ],
  },
];

const AppBrew = () => {
  const [activeLine, setActiveLine] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const handleAnimationEnd = (e) => {
    if (e.animationName === "fill-line" && !isPaused) {
      setActiveLine((prevId) => {
        return prevId === advantagesData.length ? 1 : prevId + 1;
      });
    }
  };

  const handleMouseEnter = () => {
    setIsPaused(true);
  };

  const handleMouseLeave = () => {
    setIsPaused(false);
  };

  const activeAdvantage = advantagesData.find((item) => item.id === activeLine);

  return (
    <div className="app-brew-container">
      <div className="advantages-header-section">
        <div className="advantages-title-button">
          <FaStar className="star-icon" />
          <span>Advantages</span>
        </div>
        <h1 className="advantages-heading">
          You care about <span className="highlight">more revenue</span>.<br />
          We deliver it with ease.
        </h1>
      </div>
      <div className="main-content-wrapper">
        <div className="vertical-lines-section">
          {advantagesData.map((item) => (
            <div
              key={item.id}
              className={`vertical-line-item ${
                activeLine === item.id ? "active" : ""
              }`}
              onAnimationEnd={handleAnimationEnd}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <div className="line"></div>
              <div className="details-container">
                <h3>{item.title}</h3>
                <p className="details">{item.details}</p>
                {activeLine === item.id && item.buttons && (
                  // New: Nested map to render each line of buttons
                  <div className="button-list">
                    {item.buttons.map((line, index) => (
                      <div key={index} className="button-line">
                        {line.map((buttonText, buttonIndex) => (
                          <div key={buttonIndex} className="feature-button">
                            {buttonText}
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="image-section">
          {activeAdvantage && (
            <img src={activeAdvantage.image} alt={activeAdvantage.title} />
          )}
        </div>
      </div>
    </div>
  );
};

export default AppBrew;
