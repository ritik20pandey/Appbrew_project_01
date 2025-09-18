import React, { useState, useEffect, useRef } from "react";
import FeatureHeader from "./FeatureHeader";

// BrewSwipe component
const BrewSwipe = React.forwardRef(
  (
    {
      title,
      subtitle,
      badgeText,
      backgroundImageUrl,
      mainImageUrl,
      reverseLayout,
      imageClasses,
      zIndex,
      navIcon,
      index,
      dynamicStyles,
    },
    ref
  ) => {
    // The sticky position. Each card stops 30px lower than the previous one.
    const stickyTop = `calc(95px + ${index * 30}px)`;

    return (
      <div
        ref={ref}
        className="relative  w-full max-w-5xl p-9 rounded-3xl overflow-hidden shadow-xl flex h-[50vh] transition-all duration-700 ease-in-out transform"
        style={{
          flexDirection: reverseLayout ? "row-reverse" : "row",
          position: "sticky",
          top: stickyTop, // This makes the card stop at the staggered position.
          zIndex: zIndex,
          ...dynamicStyles,
        }}
      >
        {/* Full-card background image */}
        <div className="absolute inset-0 w-full h-full z-0">
          <img
            src={backgroundImageUrl}
            alt="Background graphic with abstract patterns"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        {/* Full-card gradient overlay */}
        <div
          className="absolute inset-0 rounded-3xl z-10"
          style={{ opacity: "0.85" }}
        ></div>

        {/* The text content section */}
        <div className="relative z-20 w-1/2 p-4 sm:p-8 text-white">
          <div className="inline-flex items-center px-4 py-2 mb-4 bg-gradient-to-br from-[#2D72E1] to-[#009FE3] rounded-full text-sm font-semibold">
            {navIcon && <span className="w-5 h-5 mr-2 mt-2">{navIcon}</span>}
            {badgeText}
          </div>
          <h1 className="text-3xl sm:text-3xl font-bold mb-4 leading-tight">
            {title}
          </h1>
          <p className="text-base sm:text-lg opacity-80">{subtitle}</p>
        </div>

        {/* The image content section with custom classes */}
        <div className={`absolute inset-0 z-20 pointer-events-none`}>
          <img
            src={mainImageUrl}
            alt="A grid of various brand and company logos"
            className={`absolute ${imageClasses}`}
          />
        </div>
      </div>
    );
  }
);

// App component with scroll handling logic
function App() {
  const cardsData = [
    {
      badgeText: "Integrations",
      title: "Vast Native Shopify \n Integrations",
      subtitle:
        "Appbrew has the most ready-to-use native Shopify integrations. From CRO to referrals, and reviews to analytics, get everything you need to boost your app performance at every stage of the funnel.",
      backgroundImageUrl:
        "https://cdn.prod.website-files.com/671c75aea252ba8250473e86/671fbc967b46510286425536_home_features_background1.avif",
      mainImageUrl:
        "https://cdn.prod.website-files.com/671c75aea252ba8250473e86/671c91940ecf3c8c47bf5aa2_home_features_1.avif",
      navIcon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M4.33464 3.00008C4.33464 1.71142 5.3793 0.666748 6.66797 0.666748C7.95663 0.666748 9.0013 1.71142 9.0013 3.00008V3.33341L9.02415 3.33341C9.47068 3.33341 9.83926 3.3334 10.141 3.35399C10.4539 3.37534 10.7432 3.42103 11.0218 3.5364C11.6752 3.80705 12.1943 4.32618 12.465 4.97959C12.5804 5.25813 12.626 5.54753 12.6474 5.86039C12.6571 6.00279 12.6622 6.16007 12.6649 6.33341H13.0013C14.29 6.33341 15.3346 7.37808 15.3346 8.66675C15.3346 9.95541 14.29 11.0001 13.0013 11.0001H12.668V11.4943C12.668 12.0309 12.668 12.4738 12.6385 12.8346C12.6079 13.2094 12.5422 13.5538 12.3773 13.8774C12.1217 14.3792 11.7137 14.7871 11.2119 15.0428C10.8884 15.2076 10.5439 15.2733 10.1692 15.304C9.80839 15.3334 9.36549 15.3334 8.82885 15.3334H8.33464C7.96645 15.3334 7.66797 15.0349 7.66797 14.6667V13.5001C7.66797 13.0398 7.29487 12.6667 6.83464 12.6667C6.3744 12.6667 6.0013 13.0398 6.0013 13.5001V14.6667C6.0013 15.0349 5.70283 15.3334 5.33464 15.3334H4.50709C3.97045 15.3334 3.52755 15.3334 3.16675 15.304C2.79202 15.2733 2.44755 15.2076 2.12399 15.0428C1.62223 14.7871 1.21428 14.3792 0.958619 13.8774C0.793758 13.5538 0.728049 13.2094 0.697432 12.8346C0.667954 12.4738 0.667961 12.0309 0.667969 11.4943L0.667969 10.3334C0.667969 9.96522 0.966446 9.66675 1.33464 9.66675H2.33464C2.88692 9.66675 3.33464 9.21903 3.33464 8.66675C3.33464 8.11446 2.88692 7.66675 2.33464 7.66675H1.33464C0.966446 7.66675 0.667969 7.36827 0.667969 7.00008L0.667969 6.97724C0.667963 6.53071 0.667958 6.16213 0.688546 5.86039C0.709892 5.54753 0.755581 5.25813 0.870957 4.97959C1.14161 4.32618 1.66074 3.80705 2.31415 3.5364C2.59269 3.42103 2.88209 3.37534 3.19494 3.35399C3.49668 3.3334 3.86526 3.33341 4.31179 3.33341L4.33464 3.33341L4.33464 3.00008Z" />
        </svg>
      ),
      imageClasses: "w-4/4 h-4/4 object-contain right-0 bottom-0 -mr-50 mb-1",
    },
    {
      badgeText: "Customization",
      title: "Scalable & Consistent \n Brand Identity",
      subtitle:
        "Give your customers a consistent brand experience by customizing your app exactly how you want. Easily update & manage your app with Appbrew's user-friendly dashboard and scalable design system.",
      backgroundImageUrl:
        "https://cdn.prod.website-files.com/671c75aea252ba8250473e86/671fbc961d2988fea4bc3c11_home_features_background2.avif",
      mainImageUrl:
        "https://cdn.prod.website-files.com/671c75aea252ba8250473e86/671c9194b13ddb124487ae67_home_features_2.avif",
      reverseLayout: true,
      navIcon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M0.667969 8.00008C0.667969 3.94999 3.95121 0.666748 8.0013 0.666748C12.0514 0.666748 15.3346 3.94999 15.3346 8.00008C15.3346 9.47284 14.1407 10.6667 12.668 10.6667H12.3346C12.0038 10.6667 11.903 10.6682 11.8273 10.6782C11.229 10.7569 10.7581 11.2277 10.6794 11.826C10.6694 11.9018 10.668 12.0026 10.668 12.3334V12.6667C10.668 14.1395 9.47406 15.3334 8.0013 15.3334C3.95121 15.3334 0.667969 12.0502 0.667969 8.00008ZM6.66797 3.33341C5.93159 3.33341 5.33464 3.93037 5.33464 4.66675C5.33464 5.40313 5.93159 6.00008 6.66797 6.00008C7.40435 6.00008 8.0013 5.40313 8.0013 4.66675C8.0013 3.93037 7.40435 3.33341 6.66797 3.33341ZM9.33463 5.33341C9.33463 4.59703 9.93159 4.00008 10.668 4.00008C11.4043 4.00008 12.0013 4.59703 12.0013 5.33341C12.0013 6.06979 11.4043 6.66675 10.668 6.66675C9.93159 6.66675 9.33463 6.06979 9.33463 5.33341ZM3.33464 8.00008C3.33464 7.2637 3.93159 6.66675 4.66797 6.66675C5.40435 6.66675 6.0013 7.2637 6.0013 8.00008C6.0013 8.73646 5.40435 9.33341 4.66797 9.33341C3.93159 9.33341 3.33464 8.73646 3.33464 8.00008Z" />
        </svg>
      ),
      imageClasses:
        "w-[150%] h-[140%] object-contain left-0 bottom-0 -ml-70 -mb-29",
    },
    {
      badgeText: "Analytics",
      title: "World-Class App Analytics",
      subtitle:
        "Track campaign performance & all your app-related data in one single dashboard. Connect your app with Klaviyo, Meta, & Google to analyse custom events inside the app.",
      backgroundImageUrl:
        "https://cdn.prod.website-files.com/671c75aea252ba8250473e86/671fbc967b46510286425536_home_features_background1.avif",
      mainImageUrl:
        "https://cdn.prod.website-files.com/671c75aea252ba8250473e86/671c926ce037ed44899697c9_home_features_3.avif",
      reverseLayout: false,
      navIcon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M2.38004 6.66659C2.38712 6.66659 2.39421 6.66659 2.40131 6.66659H2.93464C2.94173 6.66659 2.94882 6.66659 2.9559 6.66659C3.12416 6.66657 3.28802 6.66655 3.42679 6.67789C3.57919 6.69034 3.75901 6.71972 3.93996 6.81191C4.19084 6.93975 4.39482 7.14372 4.52265 7.3946C4.61485 7.57555 4.64422 7.75537 4.65668 7.90777C4.66801 8.04654 4.66799 8.2104 4.66797 8.37866C4.66797 8.38574 4.66797 8.39283 4.66797 8.39992L4.66797 12.9545C4.66799 13.1228 4.66801 13.2866 4.65667 13.4254C4.64422 13.5778 4.61485 13.7576 4.52265 13.9386C4.39482 14.1895 4.19084 14.3934 3.93996 14.5213C3.75901 14.6135 3.57919 14.6428 3.42679 14.6553C3.28802 14.6666 3.12415 14.6666 2.95589 14.6666H2.38005C2.21179 14.6666 2.04793 14.6666 1.90915 14.6553C1.75676 14.6428 1.57693 14.6135 1.39598 14.5213C1.1451 14.3934 0.941128 14.1895 0.813297 13.9386C0.721099 13.7576 0.69172 13.5778 0.679269 13.4254C0.667931 13.2866 0.66795 13.1228 0.66797 12.9545L0.667972 8.39992C0.667972 8.39283 0.667971 8.38574 0.667970 8.37866C0.66795 8.2104 0.667931 8.04654 0.679269 7.90777C0.69172 7.75537 0.721099 7.57555 0.813297 7.3946C0.941128 7.14372 1.1451 6.93975 1.39598 6.81191C1.57693 6.71972 1.75676 6.69034 1.90915 6.67789C2.04792 6.66655 2.21178 6.66657 2.38004 6.66659Z M7.71338 3.99992C7.72046 3.99992 7.72755 3.99992 7.73465 3.99992H8.26798C8.27507 3.99992 8.28216 3.99992 8.28924 3.99992C8.4575 3.9999 8.62136 3.99988 8.76013 4.01122C8.91253 4.02367 9.09235 4.05305 9.2733 4.14525C9.52418 4.27308 9.72816 4.47705 9.85599 4.72794C9.94819 4.90889 9.97756 5.08871 9.99002 5.2411C10.0014 5.37988 10.0013 5.54374 10.0013 5.71199C10.0013 5.71907 10.0013 5.72616 10.0013 5.73326L10.0013 12.9545C10.0013 13.1228 10.0014 13.2866 9.99002 13.4254C9.97756 13.5778 9.94818 13.7576 9.85599 13.9386C9.72816 14.1895 9.52418 14.3934 9.2733 14.5213C9.09235 14.6135 8.91253 14.6428 8.76013 14.6553C8.62136 14.6666 8.45749 14.6666 8.28923 14.6666H7.71339C7.54513 14.6666 7.38127 14.6666 7.24249 14.6553C7.0901 14.6428 6.91027 14.6135 6.72932 14.5213C6.47844 14.3934 6.27447 14.1895 6.14664 13.9386C6.05444 13.7576 6.02506 13.5778 6.01261 13.4254C6.00127 13.2866 6.00129 13.1228 6.00131 12.9545L6.00131 5.73326C6.00131 5.72616 6.00131 5.71907 6.00131 5.71199C6.00129 5.54374 6.00127 5.37988 6.01261 5.2411C6.02506 5.08871 6.05444 4.90889 6.14664 4.72794C6.27447 4.47705 6.47844 4.27308 6.72932 4.14525C6.91027 4.05305 7.0901 4.02367 7.24249 4.01122C7.38126 3.99988 7.54513 3.9999 7.71338 3.99992Z M13.0467 1.33325C13.0538 1.33325 13.0609 1.33326 13.068 1.33326L13.6013 1.33326C13.6084 1.33326 13.6155 1.33325 13.6226 1.33325C13.7908 1.33323 13.9547 1.33321 14.0935 1.34455C14.2459 1.357 14.4257 1.38638 14.6066 1.47858C14.8575 1.60641 15.0615 1.81039 15.1893 2.06127C15.2815 2.24222 15.3109 2.42204 15.3234 2.57444C15.3347 2.71321 15.3347 2.87707 15.3347 3.04532C15.3347 3.05241 15.3347 3.05949 15.3347 3.06659L15.3347 12.9545C15.3347 13.1228 15.3347 13.2866 15.3234 13.4254C15.3109 13.5778 15.2815 13.7576 15.1893 13.9386C15.0615 14.1895 14.8575 14.3934 14.6066 14.5213C14.4257 14.6135 14.2436 14.6428 14.0935 14.6553C13.9547 14.6666 13.7908 14.6666 13.6226 14.6666H13.0467C12.8785 14.6666 12.7146 14.6666 12.5758 14.6553C12.4234 14.6428 12.2436 14.6135 12.0627 14.5213C11.8118 14.3934 11.6078 14.1895 11.48 13.9386C11.3878 13.7576 11.3584 13.5778 11.3459 13.4254C11.3346 13.2866 11.3346 13.1228 11.3347 12.9545L11.3347 3.06659C11.3347 3.05949 11.3347 3.05240 11.3347 3.04532C11.3346 2.87707 11.3346 2.71321 11.3459 2.57444C11.3584 2.42204 11.3878 2.24222 11.48 2.06127C11.6078 1.81039 11.8118 1.60641 12.0627 1.47858C12.2436 1.38638 12.4234 1.357 12.5758 1.34455C12.7146 1.33321 12.8785 1.33323 13.0467 1.33325Z" />
        </svg>
      ),
      imageClasses:
        "w-[190%] h-[300%] object-cover right-0 top-0 -mr-45 -mt-85",
    },
    {
      badgeText: "Management",
      title: "Effortless App & \n Campaign Management",
      subtitle:
        "Appbrew’s intuitive dashboard is built for marketers. You can launch new campaigns, create custom landing pages, and make updates with zero technical skills.",
      backgroundImageUrl:
        "https://cdn.prod.website-files.com/671c75aea252ba8250473e86/671fbc967b46510286425536_home_features_background1.avif",
      mainImageUrl:
        "https://cdn.prod.website-files.com/671c75aea252ba8250473e86/671c919581ae6642a9f3bee7_home_features_4.avif",
      reverseLayout: true,
      navIcon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M5.33203 2.40016C5.33203 2.0268 5.33203 1.84011 5.25937 1.6975C5.19545 1.57206 5.09347 1.47007 4.96803 1.40616C4.82542 1.3335 4.63873 1.3335 4.26537 1.3335H4.10634C3.75492 1.33349 3.45172 1.33348 3.20201 1.35388C2.93845 1.37541 2.67631 1.42296 2.42405 1.55148C2.04773 1.74323 1.74177 2.04919 1.55002 2.42552C1.42149 2.67777 1.37395 2.93992 1.35241 3.20348C1.33201 3.45319 1.33202 3.75635 1.33203 4.10778V11.8925C1.33202 12.2439 1.33201 12.5471 1.35241 12.7969C1.37395 13.0604 1.42149 13.3226 1.55002 13.5748C1.74177 13.9511 2.04773 14.2571 2.42405 14.4488C2.67631 14.5774 2.93845 14.6249 3.20201 14.6465C3.45173 14.6669 3.7549 14.6668 4.10632 14.6668H4.26537C4.63873 14.6668 4.82542 14.6668 4.96803 14.5942C5.09347 14.5303 5.19545 14.4283 5.25937 14.3028C5.33203 14.1602 5.33203 13.9735 5.33203 13.6002L5.33203 2.40016Z M6.66537 13.6002C6.66537 13.9735 6.66537 14.1602 6.73803 14.3028C6.80194 14.4283 6.90393 14.5303 7.02937 14.5942C7.17198 14.6668 7.35866 14.6668 7.73203 14.6668H11.8911C12.2425 14.6668 12.5457 14.6669 12.7954 14.6465C13.0589 14.6249 13.3211 14.5774 13.5733 14.4488C13.9497 14.2571 14.2556 13.9511 14.4474 13.5748C14.5759 13.3226 14.6235 13.0604 14.645 12.7969C14.6654 12.5471 14.6654 12.244 14.6654 11.8925V4.10779C14.6654 3.75636 14.6654 3.45319 14.645 3.20348C14.6235 2.93992 14.5759 2.67777 14.4474 2.42552C14.2556 2.04919 13.9497 1.74323 13.5733 1.55148C13.3211 1.42296 13.0589 1.37541 12.7954 1.35388C12.5457 1.33348 12.2425 1.33349 11.8911 1.3335H7.73203C7.35866 1.3335 7.17198 1.3335 7.02937 1.40616C6.90393 1.47007 6.80194 1.57206 6.73803 1.6975C6.66537 1.84011 6.66537 2.0268 6.66537 2.40016L6.66537 13.6002ZM7.9987 4.66683C7.9987 4.29864 8.29717 4.00016 8.66536 4.00016H12.6654C13.0336 4.00016 13.332 4.29864 13.332 4.66683C13.332 5.03502 13.0336 5.3335 12.6654 5.3335H8.66536C8.29717 5.3335 7.9987 5.03502 7.9987 4.66683ZM8.66536 6.66683C8.29717 6.66683 7.9987 6.96531 7.9987 7.3335C7.9987 7.70169 8.29717 8.00016 8.66536 8.00016H12.6654C13.0336 8.00016 13.332 7.70169 13.332 7.3335C13.332 6.96531 13.0336 6.66683 12.6654 6.66683H8.66536ZM8.66536 9.3335C8.29717 9.3335 7.9987 9.63197 7.9987 10.0002C7.9987 10.3684 8.29717 10.6668 8.66536 10.6668H12.6654C13.0336 10.6668 13.332 10.3684 13.332 10.0002C13.332 9.63197 13.0336 9.3335 12.6654 9.3335H8.66536Z" />
        </svg>
      ),
      imageClasses:
        "w-[84%] h-[180%] object-cover left-0 bottom-0 -ml-39 -mb-39",
    },
    {
      badgeText: "Partners",
      title: "Expert App Growth \n Partners",
      subtitle:
        "Appbrew is a specialised team of app growth partners. We strongly believe that apps can be your highest performing sales channel & we go above & beyond to help you achieve it.",
      backgroundImageUrl:
        "https://cdn.prod.website-files.com/671c75aea252ba8250473e86/671fbc95909424650303506c_home_features_background5.avif",
      mainImageUrl:
        "https://cdn.prod.website-files.com/671c75aea252ba8250473e86/671c919541ed85af7d4ff3b1_home_features_5.avif",
      reverseLayout: false,
      navIcon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M4.33464 3.00008C4.33464 1.71142 5.3793 0.666748 6.66797 0.666748C7.95663 0.666748 9.0013 1.71142 9.0013 3.00008V3.33341L9.02415 3.33341C9.47068 3.33341 9.83926 3.3334 10.141 3.35399C10.4539 3.37534 10.7432 3.42103 11.0218 3.5364C11.6752 3.80705 12.1943 4.32618 12.465 4.97959C12.5804 5.25813 12.626 5.54753 12.6474 5.86039C12.6571 6.00279 12.6622 6.16007 12.6649 6.33341H13.0013C14.29 6.33341 15.3346 7.37808 15.3346 8.66675C15.3346 9.95541 14.29 11.0001 13.0013 11.0001H12.668V11.4943C12.668 12.0309 12.668 12.4738 12.6385 12.8346C12.6079 13.2094 12.5422 13.5538 12.3773 13.8774C12.1217 14.3792 11.7137 14.7871 11.2119 15.0428C10.8884 15.2076 10.5439 15.2733 10.1692 15.304C9.80839 15.3334 9.36549 15.3334 8.82885 15.3334H8.33464C7.96645 15.3334 7.66797 15.0349 7.66797 14.6667V13.5001C7.66797 13.0398 7.29487 12.6667 6.83464 12.6667C6.3744 12.6667 6.0013 13.0398 6.0013 13.5001V14.6667C6.0013 15.0349 5.70283 15.3334 5.33464 15.3334H4.50709C3.97045 15.3334 3.52755 15.3334 3.16675 15.304C2.79202 15.2733 2.44755 15.2076 2.12399 15.0428C1.62223 14.7871 1.21428 14.3792 0.958619 13.8774C0.793758 13.5538 0.728049 13.2094 0.697432 12.8346C0.667954 12.4738 0.667961 12.0309 0.667969 11.4943L0.667969 10.3334C0.667969 9.96522 0.966446 9.66675 1.33464 9.66675H2.33464C2.88692 9.66675 3.33464 9.21903 3.33464 8.66675C3.33464 8.11446 2.88692 7.66675 2.33464 7.66675H1.33464C0.966446 7.66675 0.667969 7.36827 0.667969 7.00008L0.667969 6.97724C0.667963 6.53071 0.667958 6.16213 0.688546 5.86039C0.709892 5.54753 0.755581 5.25813 0.870957 4.97959C1.14161 4.32618 1.66074 3.80705 2.31415 3.5364C2.59269 3.42103 2.88209 3.37534 3.19494 3.35399C3.49668 3.3334 3.86526 3.33341 4.31179 3.33341L4.33464 3.33341L4.33464 3.00008Z" />
        </svg>
      ),
      imageClasses: "w-4/4 h-4/4 object-cover right-0 bottom-0 -mr-65 -mb-2",
    },
  ];

  const [cardStyles, setCardStyles] = useState(
    cardsData.map(() => ({ transform: "scale(1.1)", opacity: 0.7 }))
  );
  const cardRefs = useRef({});

  // Use this for the non-sticky space between cards
  const cardGap = 500;
  // This calculates the total height of the content to enable scrolling
  const totalHeight = `${
    cardsData.length * ((50 * window.innerHeight) / 100 + 30) +
    (cardsData.length - 1) * cardGap +
    95 * 2
  }px`;

  useEffect(() => {
    const handleScroll = () => {
      // This part of your code seems to be correct for calculating the styles
      const newCardStyles = cardsData.map((_, index) => {
        const cardEl = cardRefs.current[index];
        if (!cardEl) return { transform: "scale(1.1)", opacity: 0.7 };

        const rect = cardEl.getBoundingClientRect();
        const stickyTop = 95 + index * 30;
        const animationDistance = 200;

        let progress = 0;
        if (
          rect.top <= stickyTop + animationDistance &&
          rect.top >= stickyTop
        ) {
          progress = 1 - (rect.top - stickyTop) / animationDistance;
        } else if (rect.top < stickyTop) {
          progress = 1;
        }

        const scale = 1.1 - 0.1 * progress;
        const opacity = progress >= 0.99 ? 1 : 0.7 + 0.3 * progress;

        return { transform: `scale(${scale})`, opacity: opacity };
      });
      // This is the line that causes the infinite loop if not handled correctly
      setCardStyles(newCardStyles);
    };

    // Attach the event listener when the component mounts
    window.addEventListener("scroll", handleScroll);

    // Clean up the event listener when the component unmounts
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [cardsData]); // Add cardsData to the dependency array
  return (
    <div className=" bg-gray-100 min-h-screen">
      <div
        className="flex flex-col items-center p-4 sm:p-8"
        style={{ height: totalHeight }}
      >
        <div className="mt-[95px] mb-8">
          <FeatureHeader />
        </div>

        <div
          className="flex flex-col items-center "
          style={{ gap: `${cardGap}px` }}
        >
          {cardsData.map((card, index) => (
            <BrewSwipe
              key={index}
              ref={(el) => (cardRefs.current[index] = el)}
              zIndex={index + 1}
              index={index}
              dynamicStyles={cardStyles[index]}
              className="h-[50vh]"
              {...card}
            />
          ))}
        </div>

        {/* New Section: "Get started" button and Testimonial */}
        <div className="mt-20 w-full max-w-5xl flex flex-col items-center  justify-center p-4">
          <button className="flex items-center bg-gradient-to-r from-[#5a9cff] to-[#3a7dff] text-white font-semibold py-3 px-8 rounded-md shadow-lg hover:from-[#3a7dff] hover:to-[#2a6dff] transition-all duration-300">
            Get started
            <svg
              className="ml-2 w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 5l7 7-7 7"
              ></path>
            </svg>
          </button>
          <div className="relative mt-16 p-8 bg-white rounded-3xl shadow-xl border-l border-b border-r border-blue-200 max-w-2xl text-center">
            <p className="text-xl italic text-gray-700 leading-relaxed mb-6">
              “Our app has seen 30% increased conversion rate when we switched
              to Appbrew”
            </p>
            <div className="flex items-center justify-center space-x-4 border border-blue-200 rounded-full px-4 py-2 bg-white -mb-16">
              <img
                src="https://cdn.prod.website-files.com/671c75aea252ba8250473e86/6728944ef7b871148129ab78_9e12610bce892d5d1ac3b3bc403f91c6.avif"
                alt="Coey"
                className="w-14 h-14 rounded-full object-cover"
              />
              <div className="text-left">
                <p className="font-bold text-lg text-gray-900">Coey</p>
                <p className="text-gray-500 text-sm">
                  eCommerce Director, Sukoshi Mart
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
