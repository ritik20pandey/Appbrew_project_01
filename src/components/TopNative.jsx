import React from "react";
import "./TopNative.css";

// Import all 12 logos from src/assets
import animation1 from "../assets/animation.png";
import animation2 from "../assets/animationtwo.png";
import animation3 from "../assets/animationthree.png";
import animation4 from "../assets/animationfour.png";
import animation5 from "../assets/animationfive.png";
import animation6 from "../assets/animationsix.png";
import animation7 from "../assets/animationthirteen.png";
import animation8 from "../assets/animationeight.png";
import animation9 from "../assets/animationnine.png";
import animation10 from "../assets/animationten.png";
import animation11 from "../assets/animationeleven.png";
import animation12 from "../assets/animationtwelve.png";

const logos = [
  animation1,
  animation2,
  animation3,
  animation4,
  animation5,
  animation6,
  animation7,
  animation8,
  animation9,
  animation10,
  animation11,
  animation12,
];

const TopNative = () => {
  return (
    <section
      className="h-screen w-full bg-cover bg-center text-white flex flex-col items-center text-center px-4  pt-20"
      style={{
        backgroundImage:
          'url("https://cdn.prod.website-files.com/679630f35dce1b20dcba7777/68a0af6cacdd78fdcc5b6123_Hero%20bg.avif")',
      }}
    >
      <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight mt-24 mb-4">
        AI-Native Marketing & Support <br /> CRM for E-commerce Brands
      </h1>
      <p className="text-lg sm:text-xl mb-6 max-w-3xl">
        Scale 1:1 conversations with AI across WhatsApp, Email, SMS, Instagram,
        and more from one unified platform. Convert conversations into customers
        with BiteSpeed.
      </p>
      <div className="space-x-4 mb-6">
        <a
          href="#book-a-demo"
          className="inline-block text-white bg-gradient-to-r from-[#358cfe] to-[#1c7bfe] border border-blue-400 py-2 px-4 rounded-md text-lg font-semibold hover:from-[#1c7bfe] hover:to-[#0e64e6] transition duration-300"
        >
          BOOK A DEMO
        </a>
        <a
          href="#install-shopify"
          className="inline-flex items-center text-white bg-[#1c1c1c] border border-gray-700 py-2 px-6 rounded-md shadow-md text-lg font-semibold hover:bg-gray-800 transition duration-300"
        >
          INSTALL ON SHOPIFY
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 16 20"
            fill="currentColor"
            className="w-5 h-5 ml-3 text-green-500 " /* size & spacing */
          >
            <path d="M9.90444 6.68881L9.32095 8.85155C9.32095 8.85155 8.67056 8.55786 7.89898 8.60618C6.76821 8.67675 6.75615 9.38409 6.76766 9.56161C6.82908 10.5279 9.39608 10.7396 9.54031 13.005C9.65382 14.7872 8.58666 16.007 7.04898 16.1025C5.20366 16.2181 4.1875 15.1389 4.1875 15.1389L4.5785 13.4897C4.5785 13.4897 5.60124 14.2546 6.41944 14.203C6.95466 14.1699 7.1455 13.7389 7.12631 13.4338C7.04569 12.1728 4.95524 12.2466 4.82308 10.1739C4.71231 8.42866 5.86776 6.66166 8.41831 6.50206C9.40102 6.44018 9.90444 6.68935 9.90444 6.68935 M12.8825 19.1957L12.8397 2.91543C12.7289 2.80577 12.5129 2.83888 12.4284 2.86331L11.8658 3.03594C11.7963 2.80971 11.7062 2.59021 11.5965 2.38017C11.1973 1.6256 10.6138 1.2266 9.90749 1.22551H9.9053C9.85814 1.22551 9.81153 1.22985 9.76437 1.23365L9.75888 1.2342C9.73846 1.20929 9.71724 1.18503 9.69527 1.16145C9.38817 0.835739 8.99333 0.676682 8.52062 0.690254C7.6092 0.716311 6.70162 1.36883 5.96514 2.52783C5.44691 3.34374 5.05372 4.36811 4.9413 5.16123L3.14643 5.71223C2.61833 5.87671 2.60188 5.893 2.53224 6.38645C2.48014 6.75994 1.09766 17.356 1.09766 17.356L12.684 19.3417L12.8825 19.1957ZM9.08656 1.43451C8.93246 1.33408 8.75204 1.2874 8.53817 1.29174C7.13101 1.33191 5.90372 3.5104 5.59059 4.962L6.93853 4.54834L7.17927 4.47451C7.35585 3.55274 7.79895 2.59623 8.37859 1.98063C8.58126 1.76004 8.82051 1.57534 9.08601 1.43451H9.08656ZM7.84556 4.26985L9.78027 3.67597C9.7863 3.17654 9.73146 2.43825 9.4792 1.91711C9.21049 2.02677 8.98456 2.21894 8.82224 2.39103C8.38736 2.85408 8.03256 3.56034 7.84611 4.26985H7.84556ZM10.3862 3.49031L11.2856 3.214C11.1419 2.75148 10.8008 1.97628 10.1093 1.846C10.3243 2.39591 10.3797 3.03268 10.3862 3.49031Z M15.4821 4.12662C15.413 4.12119 14.0738 4.10056 14.0738 4.10056C14.0738 4.10056 12.9535 3.02245 12.8427 2.91225C12.7998 2.87306 12.7455 2.84835 12.6875 2.84167V19.3391L17.708 18.1019C17.708 18.1019 15.6592 4.37253 15.646 4.27862C15.6397 4.23873 15.6201 4.202.1C15.5604 4.147 15.5227 4.13013 15.4821 4.12662Z" />
          </svg>
        </a>
      </div>

      {/* h3 stays in place */}
      <h3 className="text-md text-white sm:text-lg font-medium mt-25 opacity-90 mb-4">
        Trusted by 5000+ brands across 50+ countries
      </h3>
      {/* SVG component added here */}
      <img
        src="https://cdn.prod.website-files.com/679630f35dce1b20dcba7777/68a0314f56916b83fcf79030_Component%201%20(1).svg"
        alt="Trusted brands"
        className="mx-35 w-15 max-w-sm  -mt-2 mb-8 -ml-4"
      />

      {/* Logo Scroll with margin-top so top content doesn't move */}
      <div className="logo-container w-full mt-10">
        <div className="logo-scroll">
          {logos.map((logo, index) => (
            <img key={index} src={logo} alt={`Logo ${index + 1}`} />
          ))}
          {/* Duplicate for seamless scrolling */}
          {logos.map((logo, index) => (
            <img key={`dup-${index}`} src={logo} alt={`Logo ${index + 1}`} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopNative;
