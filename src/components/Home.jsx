// src/components/Home.js

import React, { useState, useEffect } from "react";
import Filter from "./Filter";
import Card from "./Card";
import { CiSearch } from "react-icons/ci";
import { PiArrowLeftBold } from "react-icons/pi";
import { PiArrowRightBold } from "react-icons/pi";
import { IoClose } from "react-icons/io5";
const allCardsData = [
  // Your card data objects here. Make sure 'category' includes 'Returns' where applicable.

  {
    id: 1,
    title: "99Minds.io",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvNTQzM2ZmODMtNTEwZS00OTVhLTk0ODQtMDdhMjU0YWMwNDA0LzMzOTZlNzEyLTMzOGUtNGQ4YS05ZDgyLWYxM2JlNjdjYmUwYy5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan"],
    collection: [],
    category: ["Rewards"],
    description:
      "99minds is an omnichannel gift card and loyalty platform designed for retailers and eCommerce businesses. Merchants may create customer experiences through gift cards, loyalty programs, and promotional offers, all integrated into their existing systems. What is 99minds? 99minds is an omnichannel gift card and loyalty platform designed for retailers and eCommerce businesses. Merchants may create customer experiences through gift cards, loyalty programs, and promotional offers, all integrated into their existing systems. Key Features and Services: • Gift Card Management: Addition and redemption of gift cards via Google & Apple Wallet apps, letting customers receive reminders when near physical stores. • Loyalty Programs: Develop digital loyalty cards that customers can access with location-based notifications. • In-store Payments: Provide a streamlined payment experience across various platforms—online and in-store. • Offers Management: Lets users save offers directly to their digital wallets with features like expiration notifications.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },

  {
    id: 2,
    title: "Adjust",
    logo: "	https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvNDZiMzE3YjQtZjFlZS00YzRkLTgzZDYtMWE3Mzg1Y2YyYmQ4LzQ4OGEzM2QxLWE4ZWItNGJmYS1hODIzLTA3OGJkODMyMTA5Mi5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan", "Enterprise"],
    collection: ["Native Integration"],
    category: ["Attribution"],
    description:
      "Adjust: Attribution, analytics, fraud prevention, CTV AdVision, Audience Builder. Optimize campaigns, track user journeys, prevent fraud, and automate tasks. Dynamic user segments, and unlimited raw data access for insightful, cost-effective marketing. What is Adjust? Adjust is a mobile marketing platform that provides analytics and attribution services, helping businesses track and optimize their mobile advertising campaigns and app performance. Key Features and Services: • Attribution Tracking: Precise tracking of where app users are coming from. • Fraud Prevention: Advanced tools to detect and prevent fraudulent activities in mobile advertising. • Analytics and Reporting: Comprehensive analytics and reporting features.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 3,
    title: "Afterpay",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvMzQwM2UzZDYtNDE1ZS00OTlhLTk2YmYtYmE0OGY5OTk1YmU0L2FmdGVycGF5X2xvZ28tYzZmMTg2MTYzNDJmOTdjNDdjODI0NTdjZjA2ZWIwMGUwMjQ5ODMwODA5ZmYwOTJjMzI3MjdmNWRmZjhhMWViYV8xLnBuZyIsImVkaXRzIjp7InRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MzAwLCJoZWlnaHQiOjEyMCwiZml0IjoiaW5zaWRlIiwiYmFja2dyb3VuZCI6eyJyIjoyNTUsImciOjI1NSwiYiI6MjU1LCJhbHBoYSI6MH19fX0=",

    plan: ["Pro Plan"],
    collection: [],
    category: ["Payment Services"],
    description:
      "Afterpay: Finance app enabling interest-free installments. Boost sales, acquire customers effortlessly. In-store & online payments. Enhance loyalty, customize emails, ensure security with encryption and two-factor authentication. What is AfterPay? Afterpay is completely free for customers who pay on time – helping people spend responsibly without incurring interest, fees or extended debt. Afterpay empowers customers to access the things they want and need, while still allowing them to maintain financial wellness and control, by splitting payments in four, for both online and in-store purchases. Key Features and Services: • Easily add custom payment messages to valuable, highly engaged customers. • Our partners using on-site messaging have seen lifts in AOV & shopper frequency. • You get paid upfront while customers can pay over time.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },

  {
    id: 4,
    title: "Algolia",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvMjM4NTQ5MjAtYmJkYi00MTlkLWIwZDktNDQ3NDE2NGNmZGM4L0FsZ29saWEtbG9nby1ibHVlLnBuZyIsImVkaXRzIjp7InRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MzAwLCJoZWlnaHQiOjEyMCwiZml0IjoiaW5zaWRlIiwiYmFja2dyb3VuZCI6eyJyIjoyNTUsImciOjI1NSwiYiI6MjU1LCJhbHBoYSI6MH19fX0=",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["Search"],
    description:
      "Algolia NeuralSearch uses AI to understand user intent and deliver accurate search results, even for complex queries. Features include natural language understanding, real-time query suggestions, neural hashing, adaptive learning, and global scalability. What is Algolia? Algolia is the world’s only end-to-end AI search and discovery platform. The company delivers a combination of market-leading natural language processing and keyword via vector search – all uniquely packaged on a single API and supported by hyperscale indexing. Key Features and Services: • Rank search results by popularity, discount rate, weight, or any datapoint • Configure and optimize your Collections: enable filters, sort order, and more • Promote your own set of products within Collections and search results • Always-on syncing: Your new products are immediately available in search results • Customize your Shopify search to your brand through your Shopify dashboard.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 5,
    title: "Ali Reviews",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvZWUyNGI5ZGQtZDAwMS00YjExLTg3MmItNjhiYjFkZWJhNDE4L2ZhOGQ3ODVhLWFlZGItNGVjNS05NWJjLTIwNmYwZmJhMzc2OC5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan"],
    collection: [],
    category: ["Reviews"],
    description:
      "Ali Reviews: Top-rated review app for e-commerce. Automated review requests, customizable widgets, product review management, import/export, review analytics, moderation, multilingual support, media reviews, SEO optimization, review reminders. What is Ali Reviews? Give your site amazing social proof and boost sales. Import and show product reviews & star ratings. Key Features and Services: • Send automated review requests with pre-made templates via Email & SMS • Bulk import reviews with AliExpress Reviews Importer, Amazon, Dsers & Ali Orders • Perform store the most attractive on any page with eye-catching review displays • Turn photo reviews & UGC into amazing marketing assets to share on social media • Easily gather insightful reviews with custom questions, Q&A, incentive program Explore More: • Click here to learn more about Ali Reviews • Click here to view Ali Reviews's Shopify App Store Page.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },

  {
    id: 6,
    title: "Apple Pay",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvNjNhMDA3NjgtOTBiNy00YzJiLTlhMDAtYmIyYWRmY2MzNGE1LzY4MTA5NzhiLWQyZjItNGEzZi1hYmI4LWRmZjYwNGJmOTk2Mi5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan"],
    collection: [],
    category: ["Payment Services"],
    description:
      "Apple Pay: Digital wallet & mobile payment by Apple. Store card info for fast payments. Reach 1B+ active iPhones, offer seamless checkout, boost conversions, increase purchase frequency. No extra fees, easy integration, privacy, and security. What is Apple Pay? Apple Pay replaces your physical cards and cash with an easier, safer, more private and secure payment method. Use it online, in apps, and in stores. It’s the simple way to pay every day. Key Features and Services: • Digital Wallet Functionality: Apple Pay replaces physical cards and cash with a secure and private digital payment method, usable online, in apps, and in stores. • Apple Pay Later: Offers the option to split purchases into four equal payments over six weeks without interest or fees, with a quick approval process that doesn't affect the user's credit score. • Apple Cash Integration: A digital card within the Wallet app for easy sending and receiving of money, usable wherever Apple Pay is accepted.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 7,
    title: "AppsFlyer",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvYzFiZTAxNGMtZDQxZi00ODhlLTljNzEtZmJkNTFjN2RmNGFhL0FGTG9nby0zLnBuZyIsImVkaXRzIjp7InRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MzAwLCJoZWlnaHQiOjEyMCwiZml0IjoiaW5zaWRlIiwiYmFja2dyb3VuZCI6eyJyIjoyNTUsImciOjI1NSwiYiI6MjU1LCJhbHBoYSI6MH19fX0=",

    plan: ["Pro Plan", "Enterprise"],
    collection: ["Native Integration"],
    category: ["Attribution"],
    description:
      "AppsFlyer: Measurement, analytics, engagement, and fraud protection tools. Accurate install & engagement data. Optimize ad spend, unified analytics. Personalized journeys, audience targeting. Comprehensive fraud protection, raw data access. What is AppsFlyer? AppsFlyer provides the measurement, analytics, engagement, and fraud protection technologies you need to get the answers to all of your questions, and make good choices for your business and customers. Key Features and Services: • Campaign Analytics and Attribution: Provides detailed insights into marketing campaign performance, helping to identify which campaigns are most effective in driving app installs and user engagement. • User Acquisition Optimization: Offers tools to optimize user acquisition strategies, enabling developers to increase their return on investment and effectively scale their user base. • Fraud Protection: Includes robust measures to protect against mobile ad fraud, ensuring that marketing budgets are spent on genuine user interactions and not on fraudulent activities.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },

  {
    id: 8,
    title: "Attentive Mobile",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvbG9nby8wMTdjYzQwOC00ZGQ1LTQyN2UtYjY4ZC01YmI3ZjhjYWM4NWYvMjk4YWFiY2MtOTYxZi00N2YxLTkxODktYjZhMTE5OGJhNWVkLnBuZyIsImVkaXRzIjp7InRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MzAwLCJoZWlnaHQiOjEyMCwiZml0IjoiaW5zaWRlIiwiYmFja2dyb3VuZCI6eyJyIjoyNTUsImciOjI1NSwiYiI6MjU1LCJhbHBoYSI6MH19fX0=",

    plan: [],
    collection: [],
    category: [],
    description:
      "Attentive: Power sales with text message marketing. Personalize messages, grow subscriber lists, target audience with data, ensure compliance, and track campaign performance for optimal ROI. Elevate revenue through effective, compliant SMS marketing. What is Attentive? Attentive's SMS-first platform helps brands engage through two-way, personalized conversations. Key Features and Services: • Playbook: Our CS team helps you set, track, and deliver program KPIs • Growth: Grow SMS list faster w/ patented two-tap technology and high-performance • Identity: Power segmentation and personalization with rich identity data points • Messaging: Drive high CTRs in the customer lifecycle with personalized messages • Compliance: In-house TCPA experts & templates ensure your program is compliant",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 9,
    title: " Back In Stock Restock",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvZTYwZjRlYTItNmMxOS00MWY5LTkyNmEtNmMyNGVjYTBmOTdjLzcxOTVmM2ZiLTNlODMtNDUwYy04ZWFiLWZhMzg3MWZlZWMxNC5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: [],
    collection: [],
    category: [],
    description:
      "Back In Stock Restock app by Zooomy for Shopify. Allow customers to sign up for email alerts when products are back in stock. Seamless integration with Shopify themes and variants, automatic emails, admin notifications, and customization options What is Zooomy Back in Stock? Zooomy Back in Stock is a Shopify app that lets you notify your customers when certain products get back to your store. It supports both manual and automated emails. Key Features and Services: • Customers can sign up for notification when product is out of stock • Both automatic and manual restock email features are available in app. • Works well with 2.0 themes. Match the look of back in-stock / Restock with theme",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 10,
    title: "Blaash Video Commerce Platform",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvY2M2NDE3ZDAtZjgwNS00MjZkLWEzODQtZDkwZDJjZjlhMzc1LzAzMmM4ZmY4LTViY2YtNDI0My04YTAxLWE4MGYwY2VlYTYyMi5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan"],
    collection: [],
    category: ["Video"],
    description:
      "Blaash.io: Automated content generation, engaging video features, Web Stories, Shoppable Videos, Live Commerce. Increase sales, boost conversion rate, engage app visitors, unmatched site speed performance, AI-powered content generation.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 11,
    title: "Blitz (Previously Grow Simplee)",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvNzc4NTkxYTgtNWRlZC00ZmJlLTk2ZjMtNDcyZDM1YmJlMjJmLzAzMDBiNjE4LTJkOTQtNDFhZi04MTVkLWU0NzJmNGE5ZjZmZC5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan"],
    collection: [],
    category: [],
    description:
      "GrowSimplee: Innovative logistics solution for fast, efficient deliveries. Boost sales, improve customer satisfaction, and optimize inventory placement. Real-time tracking, multi-platform integration. What is Blitz? Same-Day Delivery Platform to Accelerate Your Ecommerce Sales & Increase Retention by 2x. Key Features and Services: • Faster Delivery Options: Blitz offers a range of rapid delivery services, including next-day, same-day, and even 4-hour delivery options. • Optimized Inventory Placement: Provides solutions for forecasting demand and optimizing fulfillment costs. • Real-Time Order Tracking",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },

  {
    id: 12,
    title: "Boost Commerce",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvZTE3MzM0MGQtYWQ0ZC00MWE3LTk4MDctYzU3MjY3M2MxMWY4L2Jvb3N0Y29tbWVyY2UtbG9nb183ZTM0NmMzZi1hMWU0LTQxNmEtODQzZC1iNWM1MzI4ZmFiZDFfMjQweC5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["Search"],
    description:
      "Boost: Tailored ecommerce search solution. Advanced functionality - typo tolerance, synonyms, filters. Personalized results enhance shopping. Customizable design. Gain insights with analytics, optimize search experience, and elevate conversions. What is Boost Commerce? Build Powerful Product Search & Discovery With Boost AI Boost offers complete solutions for upgrading Site Search, Recommendation, Merchandising, and Navigation using AI. Make your Shopify store smarter, easier to measure & manage with Boost AI Search & Discovery. Key Features and Services: • AI-powered search bar: search suggestion, typo tolerance, AI synonyms, stopwords • Various recommendation settings in home, collection, product & cart page. • Visual merchandising tools with pin, boost, demote & hide product strategy. • Custom product filter w/ unlimited Filter options: tag, metafield, variant, etc. • Insightful analytics with detailed collection filter & search behavior report.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 13,
    title: "Branch",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvM2NmNDZjOWMtNGI1MS00ODFmLTgyNGUtYmQyNWQzZmU3Nzk5L2xvZ28tZGFyay5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Enterprise"],
    collection: ["Native Integration"],
    category: ["Attribution"],
    description:
      "Branch provides solutions that unify user measurement across different devices, platforms, and channels. The introduction of mobile has divided today’s businesses, causing inaccurate attribution and links that don’t work, leading to wasted marketing spend and broken customer journeys. Branch fixes that by providing a holistic view of various user touch points and ensuring that links take the user to the right place on the website or native app.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 14,
    title: "Clarity",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvY2NlYmRkM2EtNmEzMy00YzI5LWI2ZDQtOWE2NjQxYWI2MDljL2M5OTIzYjEzLTc2N2ItNDVlNS1hYTA0LWJiZDBmMTljN2VlYi5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["Analytics"],
    description:
      "Clarity is a free product that captures how people use your site. Setup is easy and you'll start getting data in minutes.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 15,
    title: "CleverTap",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvMmRkMWI5YjAtYTEzYi00ZmM0LWEyZDktNzIyM2YyMzk5MDZmLzNiMDdlYTZmLWU1MDYtNGYxNy1hODNlLWVkNjMyZTMyZGZlMy5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan", "Enterprise"],
    collection: [],
    category: ["Analytics", "Push"],
    description:
      "CleverTap: Cloud-based retention platform for personalized touchpoints. Real-time analytics, user segmentation, omnichannel engagement. All-in-one solution for analytics, segmentation, and messaging. TesseractDBTM for performance. What is CleverTap? CleverTap is a customer retention and engagement cloud that empowers digital consumer brands to increase customer retention and lifetime value. Key Features and Services: • No-code solution to integrate their Shopify stores seamlessly • Have a seamless flow of Events and User data to the CleverTap Account • Send personalized communication to users on channels like Web Push and Popups",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 16,
    title: "ClickPost",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvYmMwYjI5ZTUtYjI2OC00NDZhLTlmMDQtOGM0YTI0YmY2ZWVmL2VkODY3NmZiLWI2ZmQtNDU4Ni05YjVhLWZlM2YwMDdmMDE0YS5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan", "Enterprise"],
    collection: ["Native Integration"],
    category: ["EDD", "Post Order"],
    description:
      "ClickPost: Pre-integrated carriers, real-time tracking, performance monitoring. Data-driven selection, unified tracking. Resolve delays, reduce exceptions, optimize returns. Integrated tracking cuts calls by 70%, enhancing customer experience. What is ClickPost? ClickPost is world's fastest-growing All-in-one logistics management platform, helping brands deliver awesome post-purchase experience to their customers. ClickPost has various modules such as NDR management, Returns & Exchanges, Shipment tracking, COD reconciliation, EDD prediction and much more. Key Features and Services: • An easy-to-use self-serve return portal for your customers. • Dashboard to manage returns and take action on them. • Automated email updates for customers during the return process. • Make smart business decisions through comprehensive reports of returns. • Multi-language support for the branded return portal.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 17,
    title: "Contlo",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvNDI0OWYzNzEtM2M1ZS00ZDBmLTgzYjUtMWU0MDdjYjc2ZDM3LzkzZmRmYWM3LTc5ZTAtNDdlOC05NTFiLTIwZTkxMWJmZTc0YS5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan", "Enterprise"],
    collection: ["Native Integration"],
    category: ["Analytics", "Push"],
    description:
      "Contlo: AI native marketing platform. Leverage own AI model for end-to-end optimization. Personalized email, conversational messaging, generative AI content. Automate journeys across channels. Performance insights, audience management. What is Contlo? Contlo is a full-stack commerce data and marketing platform, built ground up for eCommerce & D2C brands and takes care of use cases specific to the eCommerce merchants out of the box. Key Features and Services: • Omni-channel Marketing campaigns across Email, SMS, WhatsApp, Webpush & Website • Advanced analytics & Business Intelligence - Sales, Marketing, Product, Customer • No-code store personalization - 5+ types of forms to collect zero party data • Drag & Drop email builder",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 18,
    title: "DeltaX",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvYzA3MmQ4ZmYtNGFkMi00ZjZmLWFmNDItNWFiZDcxMmQxYzVmLzVmYzYxNTNiLTEzOTQtNDRhNy04NjgyLTNiYWEwMzA5YTI3Ni5qcGVnIiwiZWRpdHMiOnsidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjozMDAsImhlaWdodCI6MTIwLCJmaXQiOiJpbnNpZGUiLCJiYWNrZ3JvdW5kIjp7InIiOjI1NSwiZyI6MjU1LCJiIjoyNTUsImFscGhhIjowfX19fQ==",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["Analytics"],
    description:
      "DeltaX is an enterprise-grade full-stack cross-channel advertising solution. We leverage deep learning technology to break complex data sets and enable digital marketers and advertisers to understand consumer behavior and frame better outreach strategies accordingly, only to help them get the best out of their digital media investments. Our sophisticated data-driven platform help agencies and advertisers monitor, measure, optimize and derive intuitive insights such as multi-channel attribution out of advertising campaigns automatically, across various media channels (search, social, display, etc). The platform integrates with over 100+ popular digital media providers (Google Adwords, Bing Ads, Facebook ads, Yahoo Gemini, Twitter etc.) via seamless APIs.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 19,
    title: "Eco Returns",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvZTAwMmFlZmEtOTZlYS00ZWI0LWIxNTItNGRhNjc5ZmEwYmRlLzViZmM4NTZjLThjZTMtNGJlNS1iYzMzLWFiY2UyZjA0Y2FiNC5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan"],
    collection: ["Webview"],
    category: ["Returns"],
    description:
      "Optimize BFCM Returns & Exchanges with AI to save costs, reduce returns, and boost efficiency EcoReturns is an AI-powered Shopify returns app perfect for automating returns and exchanges this Black Friday and maximizing efficiency. EcoReturns effortlessly handles increased volume, making the surge of post-BFCM returns easy to handle. It offers a configurable return portal, policies, reasons, automation rules, and branded notifications. Easily migrate from Loop Returns, Aftership, or Return Prime. Automate RMAs and pickups to reduce TAT and enhance post-purchase experiences. • Automate Pickups, Shipping labels, refunds, store credits, and exchanges. • Use inbuilt discounted labels/shipping or connect your own shipping provider. • AI-based tools to prevent returns, RTO & improve your profitability. • APIs and Integrations with shipping carriers, 3PL, ERP, OMS, CRM, Dropship etc. • ChatGPT powered chatbot for awesome customer experience",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 20,
    title: "Facebook Pixel",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvZmUxODVlODctY2NkMy00MGViLWFjNjAtOTcxYzQzNTEzNTkyL2Rvd25sb2FkLnBuZyIsImVkaXRzIjp7InRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MzAwLCJoZWlnaHQiOjEyMCwiZml0IjoiaW5zaWRlIiwiYmFja2dyb3VuZCI6eyJyIjoyNTUsImciOjI1NSwiYiI6MjU1LCJhbHBoYSI6MH19fX0=",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["Ads"],
    description:
      "Facebook Pixel allows you to track Facebook users that visit your site so you can retarget them with advertising later. This integration will add your Facebook pixel to your checkout, upsell, and thank-you pages to track and automatically send data to your Facebook Ads Manager account.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 21,
    title: " Fast Simon",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvYjk1MDI0NmEtMzEwMy00Y2I5LThhM2YtZjFmNzIwMmMyZDliL2JmYjNmOGEwLWI4MjMtNDU2Yy05YjBhLTJmMDZjMjc5NzBkMC5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan"],
    collection: [],
    category: ["Search"],
    description:
      " Fast Simon: AI-powered ecommerce optimization. AI merchandising, personalized shopping, AI search, visual discovery, growth accelerators. Elevate conversions and AOV through personalized experiences. What is Fast Simon? Maximize Your Store Sales & ROI with Search, Filters, Merchandising, and Personalization. Key Features and Services: • Search & Discovery directs shoppers with peak speed and accuracy based on intent • Merchandising engages and inspires shoppers while optimizing inventory & sales • Personalized Search & Filters that boost customers' conversions • Email & SMS integration that helps re-market & retarget with unrivaled precision • Search Audiences lets you target and personalize the entire customer journey",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 22,
    title: "FenixCommerce",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvbG9nby9kZjlhNWI2NS1kMTQ0LTQwZWUtOWNkMi0yMjg1YjY3NDQ1NjQvMjQwZTEwZTYtNTdmOC00NTM0LWFkZGEtMDgxZjZhMjk0ZTA4LnBuZyIsImVkaXRzIjp7InRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MzAwLCJoZWlnaHQiOjEyMCwiZml0IjoiaW5zaWRlIiwiYmFja2dyb3VuZCI6eyJyIjoyNTUsImciOjI1NSwiYiI6MjU1LCJhbHBoYSI6MH19fX0=",

    plan: ["Pro Plan", " Enterprise"],
    collection: [],
    category: ["EDD"],
    description:
      "FenixCommerce: Elevate customer experience with real-time delivery estimates. Streamline operations, attract customers with transparent communication, and enhance loyalty. Advanced analytics for optimized performance What is Fenix? Reduce cart abandonment, Increase shipping revenue and Conversion with AI-Powered Shipping Solution. Key Features and Services: • Increase conversion by providing accurate delivery dates on the product pages. • Reduce cart abandonment with multiple Shipping options, Estimated Delivery Dates • Upsell fast delivery on the checkout increasing shipping revenue",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },

  {
    id: 23,
    title: "Findify",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvNzBmNjYyNGYtMjA0ZS00ZjkyLTk5ZmMtMDJkNDE2MzQ0OGVkL0ZpbmRpZnktTG9nb19HVDhyRm9ULmpwZyIsImVkaXRzIjp7InRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MzAwLCJoZWlnaHQiOjEyMCwiZml0IjoiaW5zaWRlIiwiYmFja2dyb3VuZCI6eyJyIjoyNTUsImciOjI1NSwiYiI6MjU1LCJhbHBoYSI6MH19fX0=",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["Search"],
    description:
      "Findify: Ecommerce search and personalization solution. Advanced search, autocomplete, filtering. Personalization with recommendations, dynamic merchandising. Detailed analytics, improve search experience, drive sales. What is Findify by Maropost? Findify is the unified e-commerce discovery platform. Findify products harness the power of machine learning and big data to deliver continuously improving Search & Recommendations based on what's most likely to convert to a sale in your store at any given time. Key Features and Services: • Search anything (including content) utilizing NLP, personalization, and more. • Full product control with powerful merchandising rules & visual drag & drop. • Fully customizable front end. Leverage pre-built components or tailor everything • Filters, grid control, promo cards & reviews integrations to inspire shoppers. • Active sync ensures all product data (incl. metafields) update within seconds.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 24,
    title: "Firebase",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvZmZjZTg2ZGQtMDdiNy00ZThjLWJmMjEtMDVjMzUyODk5MjZmL2xvY2t1cC5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["Push"],
    description:
      " Firebase by Google: Streamline app development. Real-time database, authentication, cloud functions, Crashlytics, cloud storage, messaging, performance monitoring, and A/B testing. Build, optimize, and grow apps with ease. What is Firebase? Firebase is an app development platform that helps you build and grow apps and games users love. Key Features and Services: • Real-time database: Provides a NoSQL cloud-hosted database for real-time synchronization and offline support for mobile and web applications. • Cloud Firestore: A scalable NoSQL document database that enables real-time syncing across devices and offline data access. • Crashlytics: Helps to track, prioritize, and fix stability issues in real time by providing insights into crashes, errors, and performance issues.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 25,
    title: "Firework",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvZDY3Y2ZmODUtZjFkMy00ZDk1LWEwZDUtY2FlZWJhZjk2YmY2LzdhNmM1M2JiLTc4YWUtNDdhOC1iZDM5LTA1NzBiNmI1ZDc4NS5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["Video"],
    description:
      "Firework: Complete video commerce solution. Create vertical videos with AI-powered Creation Studio, engage customers with Livestream Shopping, Shoppable Video, Firework Amplification, and Instant Checkout. All-in-one platform for seamless video commerce. What is Firework? Firework brings TikTok-like interactive video experiences to your own websites and apps. We enable customers to create and host native, shoppable video content for engaging product discovery, seamless shopping experiences, and a deeper emotional connection with consumers. Key Features and Services: • Interactive Short Video • Digital Showroom Livestreams • 1:1 Video Chat • Video Creation Studio • First-party data",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 26,
    title: " Flits Rewards",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvMjdiYWM0YjctZGMzZi00Mzc0LTk3YmYtZjEzOGI2MjhiNWJkL2U5NjFhOWU2LTc1MTItNDljZi04NmVjLTQ0YjVlNWFiODlkOS5qcGVnIiwiZWRpdHMiOnsidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjozMDAsImhlaWdodCI6MTIwLCJmaXQiOiJpbnNpZGUiLCJiYWNrZ3JvdW5kIjp7InIiOjI1NSwiZyI6MjU1LCJiIjoyNTUsImFscGhhIjowfX19fQ==",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["Rewards"],
    description:
      "Flits is one of a kind centralised dashboard system that lets merchants use multiple features and display them on the store's website. The primary feature lets store owners enhance their existing customer account page to a beautiful and comprehensive account page with features like re-order, recently viewed items, etc. Flits transforms the customer account page to reflect the brand. Additional features (paid add-ons) include- Wishlist- to help customers bookmark their favorite products. Social Login- For simple and quick logins. Reward program- Give store credits based on the customer journey. Advanced order filter- Lets customers filter and sort their order history.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 27,
    title: "Google Ads",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvMzBkZWQzMTEtMTM1NS00NzA3LTliNzctYjAzNTRmMmFmMTI0L0Fkc19sb2dvX2hvcml6b250YWwucG5nIiwiZWRpdHMiOnsidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjozMDAsImhlaWdodCI6MTIwLCJmaXQiOiJpbnNpZGUiLCJiYWNrZ3JvdW5kIjp7InIiOjI1NSwiZyI6MjU1LCJiIjoyNTUsImFscGhhIjowfX19fQ==",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["Ads"],
    description:
      " Google Ads: Google's PPC platform for businesses to gain visibility across Google's properties. Offers search, display, shopping, and YouTube ads. Share account access with Appbrew to measure campaign performance with precision. What is Google Ads? Google Ads is an online advertising platform developed by Google, where businesses can display ads on Google's search results page. Key Features and Services: • Search Advertising: Allows businesses to place ads on Google's search results pages. • Display Advertising: Enables businesses to show visual or text ads on a vast network of websites across the internet • Video Advertising: Offers the opportunity to create and show video ads, primarily on YouTube",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 28,
    title: " Google Analytics",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvOWVlODk5ODgtYjI3My00NGYxLWFmYzUtNDQxZGViZDFkZDUxLzUzYTE3YWNkLThjMGMtNDgzMC05YjE1LWY3NDIyMGM4NGM0OC5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["Analytics"],
    description:
      "Google Analytics lets you measure your advertising ROI as well as track your Flash, video, and social networking sites and apps.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 29,
    title: "Gorgias",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvbG9nby80NWU2ZjNiNi1iNjA1LTRkYjAtYTI2NS1jY2Q0NWVjZTEzYTcvODlmY2Q3YzctY2Q3NC00YjIzLTg2MGUtMWVlMzk1MDA1ZWFjLnBuZyIsImVkaXRzIjp7InRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MzAwLCJoZWlnaHQiOjEyMCwiZml0IjoiaW5zaWRlIiwiYmFja2dyb3VuZCI6eyJyIjoyNTUsImciOjI1NSwiYiI6MjU1LCJhbHBoYSI6MH19fX0=",

    plan: ["Pro Plan"],
    collection: ["Webview"],
    category: ["Customer Support"],
    description:
      "Gorgias transforms customer service into profit centers with quick responses, automation, and centralized ticket management, enhancing the shopping experience. What is Gorgias? Gorgias is a one-of-a-kind customer service platform specifically designed for ecommerce businesses to deliver effortless customer service at every stage of their growth. Key Features and Services: • Prioritize email, chat, voice, SMS, WhatsApp and social comments/DMs in one feed • Get full customer context before answering, with order and conversation history • View, edit, and cancel Shopify orders without leaving the Gorgias customer view • Improve your support: Track team activity and support metrics on live dashboards • Instantly answer shopper questions with self-service menus — no agent required",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 30,
    title: "Judge.me",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvNmYwZDk3MjAtODNiMi00ZWRmLWJkMTQtNjliYTZhNWZiZjQxL2VkMjU2YjVkLWZkZTQtNGEzZC1hZTVjLTNiN2QwZGUwZTY2MS5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan"],
    collection: ["Hybrid"],
    category: ["Reviews"],
    description:
      " Boost e-commerce sales with Judge.me's product review app. Customizable widgets, varied review collection methods, engagement tools, social proof sharing, and trusted review validation. What is Judge.me? Judge.me Product Reviews increases your store's conversion rate, organic traffic, and buyer engagement by leveraging your user-generated content. Key Features and Services: • Unlimited email review requests with photo and video, and in-email review forms • Display star ratings, store and product reviews, trust badges, reviews carousel • Share reviews on Facebook, Instagram, Twitter, rich snippets and Google Shopping • Engage your reviewers with Q&A, coupons, and email marketing integrations • Syndicate product reviews automatically with the Shop app, Facebook & Instagram",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 31,
    title: "Junip",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvMjA3YWM4MGMtMWFlYi00NmUxLWJhNTgtMmQ1OWRlMjZkMjMxLzcxNTEyNDRhLWE2NzItNGEzOC1hNzY2LWRlYTljMWFjYjNlMy5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["Reviews"],
    description:
      " Get more reviews from customers with mobile first submissions & unlimited requests. Use reviews across storefront, search & social.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 32,
    title: " Kapture Performance",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvN2E3Nzc1ZjktZTRlYy00YjE5LTg5NjItMzA2YTM4NGQ2MzhjLzgwOWMzZTQwLTI4YjYtNGYyMy1hMmQwLTUyMzA1MDRjZjZiMC5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["Customer Support"],
    description:
      " Stay Ahead Of The Competition: Kapture The Flag Kapture is committed to finding the best way to help you optimize your performance marketing strategy.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 33,
    title: "Kiwi Size Chart",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvNGY3OTU3OTItZjk0ZC00ZmYxLWJlMTgtNTJlM2RjMWEyZDdkL2UzODk4M2VhLWNjMjAtNDFkMy04MjAwLWY4NGQwZDI5YTNlYS5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan"],
    collection: ["Webview"],
    category: ["Size Chart"],
    description:
      " Kiwi provides accurate sizing recommendations for your Shopify store with the power of machine learning",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },

  {
    id: 34,
    title: "Klaviyo",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvbG9nby9hYjY5NDRkNy0wZTkzLTRlMjgtYTNjNy0xN2MzMjgwZmQxNjgvZDRiZWI0OWEtZjgwNy00OGY1LTkxYzUtYTcwNjFiNzA0NDQ2LnBuZyIsImVkaXRzIjp7InRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MzAwLCJoZWlnaHQiOjEyMCwiZml0IjoiaW5zaWRlIiwiYmFja2dyb3VuZCI6eyJyIjoyNTUsImciOjI1NSwiYiI6MjU1LCJhbHBoYSI6MH19fX0=",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["Analytics", "Push"],
    description:
      " Klaviyo empowers B2C businesses to own their marketing and drive growth by building stronger customer relationships. Our intelligent B2C CRM unifies customer data from all sources into a single view, enabling brands to deliver truly personalized experiences across email, SMS, mobile push, and web. Leverage powerful segmentation, drag-and-drop automation builders, predictive analytics, and AI-driven insights specifically designed for the needs of e-commerce and direct-to-consumer brands. From abandoned cart recovery and welcome series to loyalty programs and targeted campaigns, Klaviyo helps businesses turn customer interactions into repeatable revenue and lasting loyalty. Connect your tech stack seamlessly and see measurable results faster.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 35,
    title: " Loop",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvZDg5ZjIzZGMtOTcyNS00OTI1LTkwYzktNGI1YWVkODFjZDg3L2M5MzI0NjhmLTg0Y2UtNDA0Zi04ZDA3LTJmMzIyZjU4NTg4NS5qcGVnIiwiZWRpdHMiOnsidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjozMDAsImhlaWdodCI6MTIwLCJmaXQiOiJpbnNpZGUiLCJiYWNrZ3JvdW5kIjp7InIiOjI1NSwiZyI6MjU1LCJiIjoyNTUsImFscGhhIjowfX19fQ==",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["Returns"],
    description:
      "Loop helps brands optimize operations across returns, post-purchase, and reverse logistics",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 36,
    title: " Loop Subscriptions",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvMjRkNzE3MDUtNTBlNy00MjdhLWFkOTAtYjkzZjczM2Q4MWI1LzY4MzI4NjY1LTk5ZjktNGY3OS04MWZhLTJkMzBlNTE4MGFhZi5qcGciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan", "Enterprise"],
    collection: ["Native Integration"],
    category: ["Subscriptions"],
    description:
      " Loop Subscriptions helps DTC brands to increase subscription revenue and reduce cancellations through our full-stack subscription management app. Easiest Customer Portal to reduce your subscription related support tickets Reduce your cancellations by keeping subscribers excited. Automated the whole process using if-then-else rules inside Loop flows. Handle payment failures like a pro using smart dunning system. Realize revenue from failed payments. Get more than 200+ mobile friendly widget designs. Use custom css to style your widgets whichever way you want. Configure subscription models unique to your business- We power all types of subscriptions models such as auto-ship, gift, prepaid and trial subscriptions.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 37,
    title: "Loox",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvZDg1YTdlZWItMTVjYS00NDZkLTk3MWEtNGUzNTZkOWExZjMzL0dyb3VwX0NvcHkucG5nIiwiZWRpdHMiOnsidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjozMDAsImhlaWdodCI6MTIwLCJmaXQiOiJpbnNpZGUiLCJiYWNrZ3JvdW5kIjp7InIiOjI1NSwiZyI6MjU1LCJiIjoyNTUsImFscGhhIjowfX19fQ==",

    plan: ["Pro Plan"],
    collection: ["Hybrid"],
    category: ["Reviews"],
    description:
      " Loox, a Shopify-exclusive app, gathers visual reviews, referrals, and user-generated content. Easily collect photo/video reviews, amplify social proof, and run a referral program for enhanced customer engagement. What is Loox? Loox is a social proof marketing platform that empowers over 100,000 Shopify and Shopify Plus merchants to grow their brands by turning real customers into ambassadors that submit visual reviews, share product experiences, and refer friends. Key Features and Services: • Collect product reviews on auto-pilot with customized emails and review form • Offer customers a next-purchase discount for adding a photo or video to reviews • Beautiful widgets that match your brand including carousels, pop-ups, and badges • Sync reviews to Google Search, Google Shopping, Meta Shops, and more • Drive even more sales with one-click referrals and social proof upsells",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 38,
    title: " MoEngage",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvNzFjMDBlODYtMzFkMi00MWFhLTlhNjUtYWVjNTdjYzU3MWFiL2QzYjhiOWM4LTVjMWUtNDUyNC04MWFiLTA5YTVlNjNkN2QwZC5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan", "Enterprise"],
    collection: ["Native Integration"],
    category: ["Analytics", "Push"],
    description:
      " MoEngage empowers businesses with omnichannel engagement. Leverage AI automation, behavioral insights, and dynamic personalization across mobile, web, email, SMS, push, and more. What is MoEngage? MoEngage is a full-stack solution consisting of powerful customer analytics, AI-powered customer journey orchestration, and personalization - in one dashboard Key Features and Services: • Customer Insights & Analytics: Provides comprehensive insights into customer behavior and preferences • Omnichannel Communication: Allows businesses to personalize and connect with customers across the most impactful channels • Customer Journey Orchestration: Helps in creating tailored customer experiences at every stage of the customer journey",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 39,
    title: "Msg91",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvMDM1ZjRhZjQtYjc4Ni00ZGM3LWI0NWEtNzk1ZmY2YjE5NjUyL2M3NTkxYzlkLTMwN2QtNDRmNy1iYmRiLWJhNGM3NmE2ZmY2My5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["OTP"],
    description:
      " Best Cloud Communication Platform Secure and robust APIs for WhatsApp, SMS, RCS, Email, Voice, Authentication and more",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 40,
    title: "Nector",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvOTc3ZTA0M2MtYzQ2OC00OTBiLWJlNGItOTY4NTZkZDE5NjZlL2ExNDZlMDk2LTZmNTYtNGYwNi1iYzI2LWQwMWZmNGY0YzZkNC5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["Reviews", "Rewards"],
    description:
      " Maximize the effectiveness of your eCommerce retention marketing strategy by utilizing integrated solutions designed to enhance customer value and boost performance!",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 41,
    title: "Netcore",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvYTI0ZTUzMzUtNmZlYi00NmY5LTg3YTItZTQ3YWYxN2U5ZjMwLzEyZWQxMmFiLTBmMGYtNDgzZS05OGVjLWJjYjZiZjhlNDdjZC5qcGVnIiwiZWRpdHMiOnsidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjozMDAsImhlaWdodCI6MTIwLCJmaXQiOiJpbnNpZGUiLCJiYWNrZ3JvdW5kIjp7InIiOjI1NSwiZyI6MjU1LCJiIjoyNTUsImFscGhhIjowfX19fQ==",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["Analytics", "Push"],
    description:
      " Netcore Cloud invests $100 million in Unbxd! Netcore Cloud & Unbxd will together transform the future of digital commerce experience",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 42,
    title: "Okendo",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvbG9nby8wMzc5MmJlOC1mOTM3LTRhY2ItYTZmMy05ZDE4YTQ4NmI2MjIvMzg1NjRkMmQtM2ExMS00YjI1LWEyMWItNGY0OWFmYWU5MTY4LnBuZyIsImVkaXRzIjp7InRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MzAwLCJoZWlnaHQiOjEyMCwiZml0IjoiaW5zaWRlIiwiYmFja2dyb3VuZCI6eyJyIjoyNTUsImciOjI1NSwiYiI6MjU1LCJhbHBoYSI6MH19fX0=",

    plan: ["Pro Plan", "Enterprise"],
    collection: ["Native Integration"],
    category: ["Reviews", "Rewards", "Product Recommendations"],
    description:
      "Turn customers into Superfans with Okendo. Our unified platform for reviews, referrals, loyalty, quizzes, and surveys, makes it easy to cultivate advocacy, scale word-of-mouth, and maximize lifetime value. 17,000+ Shopify brands use Okendo to mobilize their customers for faster and more efficient growth, including SKIMS, Soylent, and Oh Polly.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 43,
    title: " Popcoin",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvMWU5Yzg4NTgtZGE3Ny00ZTcyLTkzNDQtNTk4ZDE3ODQ3ZjlhL2FmYTEyMmNhLTdkODgtNDQ1MC05ZTFlLTUyZjBlMTMxOWI4YS5qcGVnIiwiZWRpdHMiOnsidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjozMDAsImhlaWdodCI6MTIwLCJmaXQiOiJpbnNpZGUiLCJiYWNrZ3JvdW5kIjp7InIiOjI1NSwiZyI6MjU1LCJiIjoyNTUsImFscGhhIjowfX19fQ==",

    plan: ["Pro Plan", "Enterprise"],
    collection: ["Native Integration"],
    category: ["Rewards"],
    description:
      "POPCOINS: Elevate loyalty and rewards. In-funnel integration boosts conversion rates. Vast network of businesses, deep analysis, customization, and extensive reward store enhance customer loyalty. What is POPCoins? POPcoins will boost your customer loyalty program with the best-in-class integration in your sales funnel, leading to high conversion rates. Key Features and Services: • Transform your customer loyalty strategy with Rewards tailored to your brand • Tech support to integrate & customise the program for deep in-funnel experience • Increase repeat purchases and engagement by integrating POPcoins to your store • Extensive reward store with offers on events, movies, OTT plans, travel & more • Access our comprehensive & rich customer base to acquire and retain customers",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 44,
    title: " Privy",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvZWFiYjE4OWQtNzBjNC00YWRmLWIxZWMtY2Y1MDdjMzg2YTEyL3ByaXZ5LWxvZ28ucG5nIiwiZWRpdHMiOnsidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjozMDAsImhlaWdodCI6MTIwLCJmaXQiOiJpbnNpZGUiLCJiYWNrZ3JvdW5kIjp7InIiOjI1NSwiZyI6MjU1LCJiIjoyNTUsImFscGhhIjowfX19fQ==",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["Subscriptions"],
    description:
      "Privy enables online stores to increase conversion, grow their list, and reduce abandoned carts through targeted onsite displays and email marketing.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },

  {
    id: 45,
    title: " Quinn",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvMmYzYjJmNDQtNDBiMS00MzJiLWI4OTEtYmM4N2VlNzdhOGM4LzlhM2JiYTgyLWI2NWUtNDQzMi1hNjRhLTgxYmEyNTAyOWYyOC5qcGVnIiwiZWRpdHMiOnsidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjozMDAsImhlaWdodCI6MTIwLCJmaXQiOiJpbnNpZGUiLCJiYWNrZ3JvdW5kIjp7InIiOjI1NSwiZyI6MjU1LCJiIjoyNTUsImFscGhhIjowfX19fQ==",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["Video"],
    description:
      " At Quinn, we help you leverage your video assets (Instagram reels, TikToks) to increase your Shopify store's revenue. We are live with 100+ leading brands such as Juicy Chemistry, Faces Canada, Arata, The Face Shop, and many more! Quinn is backed by the founders of Purplle, Snapdeal, Kwench, and Mamaearth.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 46,
    title: " Rebuy",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvbG9nby8xMTJiOWYzMS1mMmJjLTRhYWEtODhjMy0wNDdjOTNiOGQ5Y2QvOGY2MWJlMjItYjI3MC00NWJmLTgzNDUtZTdiNmQ5NjlhMDVjLnBuZyIsImVkaXRzIjp7InRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MzAwLCJoZWlnaHQiOjEyMCwiZml0IjoiaW5zaWRlIiwiYmFja2dyb3VuZCI6eyJyIjoyNTUsImciOjI1NSwiYiI6MjU1LCJhbHBoYSI6MH19fX0=",

    plan: ["Pro Plan", "Enterprise"],
    collection: ["Native Integration"],
    category: ["Product Recommendations"],
    description:
      "Rebuy: Elevate Ecommerce with AI-Powered Personalization. Enhance shopping experiences, increase AOV, drive conversions, and boost customer LTV. Tailored personalization, automated retention, intelligent recommendations, and exclusive Shopify Plus features What is Rebuy? The industry-leading AI-powered, end-to-end personalization platform. Key Features and Services: • End-to-end personalization, upsells, cross-sells with A/B testing. • Smart Cart is the only fully integrated, customizable and AI-powered cart. • Data-fueled product recommendations in checkout and accelerated checkout. • Build engagement with Post-Purchase, Re-Order Landing Pages, and Smart Links. • Industry-leading integrations through every step of the customer's journey.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 47,
    title: "Recharge",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvM2U3M2Y2NTYtZDIyMi00NDIzLTg4YmUtYjcyMTU0MDUzYjI4L0NvYmFsdC5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["Subscriptions"],
    description:
      " Recharge is the leading subscription management solution, helping ecommerce merchants of all sizes launch and scale subscription offerings. Recharge’s subscription billing and payment management solutions are designed to help merchants grow by increasing revenue and customer lifetime value while reducing operating costs and churn. Recharge powers subscriptions for more than 50 million subscribers across 15,000 merchants, including fast-growing brands such as Verve Coffee, Bokksu, Who Gives A Crap, Bite, Keap Candles, and Bumpin Blends. For more information, visit https://rechargepayments.com/.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 48,
    title: "Return Prime",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvbG9nby82NzJmMTZjMy1iMGMyLTQ0NGMtOTJjYy0zZGQ5ZGUyNTgzMjYvNWU1ZDA5N2YtNzI5ZC00MDRlLWI0MGItNmVkYWM3MGM4YmY4LnBuZyIsImVkaXRzIjp7InRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MzAwLCJoZWlnaHQiOjEyMCwiZml0IjoiaW5zaWRlIiwiYmFja2dyb3VuZCI6eyJyIjoyNTUsImciOjI1NSwiYiI6MjU1LCJhbHBoYSI6MH19fX0=",

    plan: ["Pro Plan"],
    collection: ["Webview"],
    category: ["Returns"],
    description:
      "Boost revenue with smart returns & exchanges Manage your Shopify store's returns and exchanges efficiently with our plug and play solution and drive more revenue per return.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 49,
    title: "REVIEWS.io",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvbG9nby9jYzViMjZjYy04NmMwLTQyZmUtOGQ2Zi0yNzc0MDE5ODY1ZDQvNmRlZjM0ZTAtY2M0ZC00ZmI4LWE1YjYtMmIzODc3YmQxODdlLnBuZyIsImVkaXRzIjp7InRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MzAwLCJoZWlnaHQiOjEyMCwiZml0IjoiaW5zaWRlIiwiYmFja2dyb3VuZCI6eyJyIjoyNTUsImciOjI1NSwiYiI6MjU1LCJhbHBoYSI6MH19fX0=",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["Reviews"],
    description:
      "Reviews.io believe word-of-mouth is great for business. So we built a product that helps businesses like yours monitor and grow their online reputation through the power of review collection and management.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 50,
    title: "Rivyo",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvYWQ2Y2Q1ZjQtYmQ2OS00ZmMxLTg2MzEtNTE2ZDllNTA1YWI3LzVhMWQ2N2U1LTcwMWYtNDllMS1hZGVkLTcxNDY2NTUxMjAyNS5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["Reviews"],
    description:
      "Introduction: Rivyo Product Reviews by WebContrive collects, displays, and manages customer reviews. Customer reviews and ratings are crucial for establishing trust and social proof. Rivyo Product Reviews by WebContrive collates reviews from Amazon, Aliexpress & Google Shopping, compiling all your reviews onto a single platform! Main Benefit Rivyo Product Reviews provides social proof and creates trust. This trust drives higher sales and enhances product visibility. Main Features Product Reviews Rivyo by WebContrive's main feature is product reviews. They help brands display testimonials to present a reliable brand image. You can also validate reviews with a verified sign. This prevents review bombing and amplifies loyal customer voices. The appearance of reviews and ratings can be customized to match your brand’s style. Reviews can also be displayed on any page using attractive widgets. Furthermore, Rivyo by WebContrive allows you to create a separate page to display the store average rating anywhere. Amazon/AliExpress Reviews It also enables you to bulk import reviews from Amazon & AliExpress. You can leverage these past reviews to establish your Shopify Store quickly. These bulk imports also highlight your brand's collective review numbers, generating more trust. Auto Request Email Rivyo by WebContrive also allows you to send automated review request emails. These personalized emails simplify and automate review collection. This passively creates more social proof & UGC while reducing your workload.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 51,
    title: "Searchanise",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvZWE4M2FjZmYtNWQxOS00YzBhLTk0M2QtZWRlMGI5YjFmZTE0L0xvZ28ucG5nIiwiZWRpdHMiOnsidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjozMDAsImhlaWdodCI6MTIwLCJmaXQiOiJpbnNpZGUiLCJiYWNrZ3JvdW5kIjp7InIiOjI1NSwiZyI6MjU1LCJiIjoyNTUsImFscGhhIjowfX19fQ==",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["Search"],
    description:
      "  Searchanise: Elevate your ecommerce with advanced search and personalization. Enable quick product discovery through autocomplete, typo tolerance, and filters. Drive engagement with tailored recommendations, email campaigns, and customizable design. What is Searchanise? Searchanise strives to make user’s searches as easy, comfortable, and informative as we can. Using custom-made APIs, Searchanise supports thousands of e-commerce businesses around the world. Key Features and Services: • Smart & Instant Search Bar, which finds matches across all in-store pages • Voice search & Personalized AI search for a seamless user experience • Unlimited out-of-the-box and custom filters by default ones,tag filters,prefixes • Configurable live search results page & product cards’ content • Merchandising tools (custom labels, sorting, autocomplete rules) to boost sales",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 52,
    title: "Searchtap",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvYTgzYWZmYTgtYjNjNC00ODM5LWI4ZDctMzQwOTFiN2E4ODZiL2NmOTVhNGMzLWMyNGEtNDllZi1iYzY0LTE0ZjlhYjg1YmM5NS5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["Search"],
    description:
      "ast and relevant search solution for small, medium, or enterprise-level e-commerce websites and mobile apps. Use SearchTap to customize, analyze, and build an amazingly effective search experience for your users with minimal IT involvement and no infrastructure investment. Key Features and Services: • Sort by Views, Add to cart, Revenue, Inventory, New launch, Variant Availability • Pin “Featured” products to the top using collection manager drag & drop editor • Use multi-segment sorting to group & sort daily deals, discounted & new products • Automatically push sold-out items to the bottom to improve store conversions • Configure product sorting to run on-demand, daily or at any frequency you choose",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 53,
    title: " Shopify Search and Discovery",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvODEwZWZiNjItOWU2Ni00NmIwLTkxZDctZGZjYmFjOGMwOTJjL2RmNjAzYjYzLWEyNGYtNDE2Mi05ODQ3LTFhNWNkYTliN2U2ZS5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["Search"],
    description:
      "The Shopify Search & Discovery app gives you more control over how customers discover your products online. You can use the app to customize product search and recommendations in your online store in the following ways: • Create custom filters to let customers refine their search and collection pages by multiple categories, which can surface more relevant results. • Activate semantic search and create synonym groups to get more intuitive search results. • Feature particular products in search results. • Adjust result types in search and predictive search. • Recommend related products on product detail pages to add to the recommendations that are automatically generated.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 54,
    title: "Smile.io",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvOGE3ZjViMTgtODQ3Yy00MTIyLWFiNzctMjgxZGJjYTc1YzAxL2xvZ28tMTFkNWM3YzkxZDFhNjU2ZjdmMTY4Yzk2OGYxNGUwYzU3MDcxMWVhMGExMjA2NTg0NTRkOTNlNjFhZDdiYzE1MS5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["Rewards"],
    description:
      "Smile: Loyalty app for small businesses. VIP tiers, referrals, customizable rewards panel, admin dashboard, customizable loyalty program What is Smile? Create your own loyalty and rewards program to turn first-time customers into forever customers Key Features and Services: • Customize the rewards launcher, panel, and emails to match your brand aesthetic • Encourage repeat purchases by allowing guest shoppers to earn points • Integrate with all your favorite apps for email, reviews, and customer service • Remind customers of their points & referral link with Nudges to boost engagement • Auto-translate your entire loyalty program to one of our 6 preset languages",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 55,
    title: "Stamped",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvbG9nby8yNDgwNmE0ZC1lODIwLTQ3NjYtOGVmMC0yOTZkMTM4NDNkODEvNGY3ZTQyNTUtOTgzNS00MjE1LWJjNWEtOWY4ZmFhNDZlZDdmLnBuZyIsImVkaXRzIjp7InRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MzAwLCJoZWlnaHQiOjEyMCwiZml0IjoiaW5zaWRlIiwiYmFja2dyb3VuZCI6eyJyIjoyNTUsImciOjI1NSwiYiI6MjU1LCJhbHBoYSI6MH19fX0=",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["Reviews"],
    description:
      "Stamped: Boost brand credibility with Ecommerce reviews and loyalty. Showcase ratings, enrich campaigns with user-generated content. Utilize Net Promoter Score, gather smart data insights, foster loyalty with VIP and referral programs. What is Stamped? Stamped helps you capture and showcase high-converting reviews & ratings, photos & videos, and Q&A. Boost your revenue with high-converting product reviews, NPS, photo & video reviews, Instagram Shoppable Gallery, Community Q&A, Checkout Reviews, and more. Key Features and Services: • Collect & import product reviews, NPS, Q&A, Google Reviews & Shoppable Instagram • Improve Google Shopping & SEO with Search Rich Snippets for SEO • Site widgets, banners, templates, and emails increase review conversions • Google integration to rank higher on Google Seller & Product Ratings",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },

  {
    id: 56,
    title: "Stay",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvbG9nby9iMDg3MDZmYy1iMTlmLTRhMjktOWIzMS0xNTVmNGE2NzA4YzMvMWVjMmM0YmUtYmRhOC00Zjg0LTkxM2MtOTYzZTEzOWY2ZDc2LnBuZyIsImVkaXRzIjp7InRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MzAwLCJoZWlnaHQiOjEyMCwiZml0IjoiaW5zaWRlIiwiYmFja2dyb3VuZCI6eyJyIjoyNTUsImciOjI1NSwiYiI6MjU1LCJhbHBoYSI6MH19fX0=",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["Subscriptions"],
    description:
      "Stay AI is the subscription management app that helps DTC brands on Shopify supercharge their growth. Elevate your subscription programs with innovative, new-to-market features to optimize for LTV and reduce churn with Stay. 🚀 Power any time of subscription program — from trials, to dynamic bundles, to prepaid — with frictionless subscriber touch points. 📈 Boost growth and reduce churn with our proprietary ExperienceEngine, an experience builder delivering rewards and upsells with AI-powered personalization and comprehensive A/B testing. 📉 Reduce subscriber churn by 30% more than any other available solution with RetentionEngine, which delivers the most advanced passive and active churn reduction tools leveraging proprietary AI to improve outcomes. We offer seamless, white-glove migration so you can make the switch from other subscription apps with ease. Reach out for a personalized demo today, and find out why top brands like Vita Coco, Olipop, Bright Cellars, and hundreds more choose Stay.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 57,
    title: "Tidio",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvY2U2YWRiNTgtZGRhYi00Yjc4LWE5ZTktM2MyMjZjOThkMWM1L2xvZ29fdGlkaW9fMS5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["Customer Support"],
    description:
      " Tidio Live Chat is a live chat service which allows you to communicate with your customers easily, also with the help of chatbots",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 58,
    title: "Trust Signal",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvY2ZjN2RmOWMtNzU2My00YjI0LTk4ZWItYWE1OWMxMDMyOTRlLzVlNTI2OGRlLTJlZGQtNDRiYy1hODJlLTcwMzRiNTdmNGVlOS5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["OTP"],
    description:
      " What is Trustsignal: TrustSignal is one of the trusted communication providers offering an Omni-channel communication suite that caters to business needs. Key Features and Services: 1. CPaaS Platform: TrustSignal offers an Omni-channel communication suite catering to business needs. 2. SMS: Trusted by 200+ D2C companies, top OTT, and 30+ brands globally for text notifications, alerts, and promotional SMS messages. 3. Voice: Cloud Telephony offers improved user interaction, customizable flows, features, and a user-friendly voice application. 4. WhatsApp: Provides account/service updates, notifications, and more by automating WhatsApp messages. Also allows receiving customer inquiries on WhatsApp and continuing the conversation. 5. RCS (Rich Communication Services): Brings a new level of interactivity to A2P messaging. 6. Integrations: Streamlines engagement flow by integrating WhatsApp and other channels with D2C, CRM, Marketing, and relevant tools.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 59,
    title: "Value First",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvOWMxYjQzNjYtY2MyNi00YWJhLWEwNTItN2Y1ZGVlYzI4YjlkLzNkZjJjNTJkLTQyNDktNGNjMy1iZDRhLTZjZjBjMThhNmFiNy5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan"],
    collection: [],
    category: ["OTP"],
    description:
      " Enterprise SMS Experience unparalleled global delivery rates through a single interface and enjoy the advantages SMS.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 60,
    title: "ViSenze",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvOWI0MzRhYjItM2M5Yy00OTRmLTlhMDYtYmYxYjg3NzRjNGIzL2NlN2JjYjQ0LTU1NDQtNDNlNy1iYjJiLTcyNmJhZGFkNDhhMi5qcGVnIiwiZWRpdHMiOnsidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjozMDAsImhlaWdodCI6MTIwLCJmaXQiOiJpbnNpZGUiLCJiYWNrZ3JvdW5kIjp7InIiOjI1NSwiZyI6MjU1LCJiIjoyNTUsImFscGhhIjowfX19fQ==",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["Image Search", "Product Recommendations"],
    description:
      " ViSenze powers visual commerce at scale for retailers and publishers. The company delivers intelligent image recognition solutions that shorten the path to action as consumers search and discover on the visual web. Retailers like Rakuten and Urban Outfitt",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 61,
    title: " Wair",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvMWUxZDE2NzUtZjdkOC00OWJiLWJkYmMtYzcwYjc4ZTU4ZTRkLzI2YjJiMGFiLTljNjgtNDI1YS1iZjc3LWRlZDY1MDI1MTQ4YS5qcGVnIiwiZWRpdHMiOnsidG9Gb3JtYXQiOiJ3ZWJwIiwicmVzaXplIjp7IndpZHRoIjozMDAsImhlaWdodCI6MTIwLCJmaXQiOiJpbnNpZGUiLCJiYWNrZ3JvdW5kIjp7InIiOjI1NSwiZyI6MjU1LCJiIjoyNTUsImFscGhhIjowfX19fQ==",

    plan: ["Pro Plan"],
    collection: ["Webview"],
    category: ["Size Chart"],
    description:
      "WAIR is inventing Sizeless Commerce. Shoppers hate using traditional sizing tools, such as size charts, model dimensions, and size based reviews. In fact, 35% of abandoned carts are due to size confusion and 72% of all returns are for size and fit reasons. WAIR developed a product and size recommendation solution where we predict the body dimensions of the shoppers and align them with the a custom recommendation algorithm built for each product. It is so powerful, that new shoppers that use WAIR convert 700% higher than those that use a size chart. Those same shoppers tend to return their products for size and fit reasons 20% less. WAIR also collects powerful data on the shoppers journey, which is fed back to the operating teams to help with product design, inventory management, and customer support.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 62,
    title: " WebEngage",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvZDY3ZDc2ZGEtZGE4NC00ZWM0LWExOTktZTc3ZDc2NTBmMjY4LzkxZGJjODNmLTNhMDQtNDMyMS1hZmQ2LTc1YTNkZjUzYjEzYy5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["Analytics", "Push"],
    description:
      "WebEngage is a customer data platform and marketing automation suite that makes user engagement and retention simplified and highly effective for consumer tech enterprises and SMBs. The platform helps brands drive more revenue from their existing customers and anonymous users through highly contextual, hyper-personalized engagement campaigns across 10 communication channels. Product and marketing practitioners, across the world, design intuitive user lifecycle journeys on the WebEngage dashboard to convert existing users through data-backed, timely omnichannel engagement campaigns. The platform offers in-depth product and marketing analytics for brands to track growth metrics and campaign performance effectively. WebEngage powers the user engagement for thousands of brands worldwide, working across several industries like E-Commerce, Edtech, Fintech, Foodtech, Media & Publications, Gaming, BFSI, Healthcare, Online Retail.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 63,
    title: "Whatamore",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvNDVhMzQ5ZDUtOTVkZC00YjgzLThmNWEtMDQ3MTYwOTU4YzMwLzAxMmNlMWRkLThlNjQtNDE4Zi04YjdkLWI4M2UxZTI5ZDZkZS5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["Video"],
    description:
      " Whatmore streamlines your content and e-commerce strategy, transforming images or videos into engaging reels synced with trending music from Instagram and TikTok. Personalise reels, target your ideal audience and leverage mood-matched songs to your Brand's Personality. Convert more with Whatmore's video shopping, optimize your performance strategy on your website without slowing down your page.",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 64,
    title: " Yagi Cancellable",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvOTcyMjQ3NmUtNDZiMy00YjMyLWFhZmQtYTNjOTEyNGUyYTMwL2JmZGY0OTNmLTlmOTAtNDdiYS1hOTliLTM4ZTJiNTc1YzEyZS5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["Post Order"],
    description:
      "Order Cancellable app allows customer to easily cancel order, and reorder all the products of an order on their own without having to contact customer support and wait for hours for reply. They can perform order cancel on the order status page, account page or order confirmation email. This would make your customers happier, reduce customer support workload and potentially reduce chargeback should an order didn't get fulfilled on time. • Let customer cancel order on their own, with one click • Let customer reorder their previous order items on their own, with one click • Set cancellation time limit, eg: customer can only cancel within 1 hour of order • App block available for Thank you / Order Status page (checkout extensibility) • Use  tag to specify products or orders that cannot be cancelled",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 65,
    title: "Yotpo",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvbG9nby82YTdkNTQwNi0yMTdmLTRkYjItYTEwZi1iODE2MGM2MTUyMzQvMjJmZTliNWQtYzVlNS00ZDVmLThjMTUtMjExOTU0NDk1ODJmLnBuZyIsImVkaXRzIjp7InRvRm9ybWF0Ijoid2VicCIsInJlc2l6ZSI6eyJ3aWR0aCI6MzAwLCJoZWlnaHQiOjEyMCwiZml0IjoiaW5zaWRlIiwiYmFja2dyb3VuZCI6eyJyIjoyNTUsImciOjI1NSwiYiI6MjU1LCJhbHBoYSI6MH19fX0=",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["Rewards"],
    description:
      "Yotpo: All-in-one eCommerce solutions. AI-powered Reviews, Loyalty, Subscriptions, UGC showcase. Engage with SMSBump, manage feedback, and drive sales through Social Ads and referrals. What is Yotpo? Yotpo helps eCommerce brands collect product reviews that drive social proof. With AI-powered reviews widgets, Yotpo makes it easy for eCommerce brands of all sizes to gather high-quality product reviews that impact the path to purchase. Key Features and Services: • Stand out on search with Google Seller Ratings and Google Shopping Ads • Connect your reviews with our SMS, loyalty, and subscriptions product synergies • Use our marketer-friendly solution to customize your reviews widget • Collect and display Photo & Video reviews to showcase social proof • Leverage Smart Filters to build buyer confidence by displaying relevant content",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
  {
    id: 66,
    title: "Zevi",
    logo: "https://content.partnerpage.io/eyJidWNrZXQiOiJwYXJ0bmVycGFnZS5wcm9kIiwia2V5IjoibWVkaWEvY29udGFjdF9pbWFnZXMvZmZmMjgxM2ItM2FiNS00NjY0LWJlMmMtNTJmMzBiNDE5YmNmL2JkZGZiMjk1LTIxMGEtNGZhOS1iNGJjLWYyMTRmZjhmMGUxMy5wbmciLCJlZGl0cyI6eyJ0b0Zvcm1hdCI6IndlYnAiLCJyZXNpemUiOnsid2lkdGgiOjMwMCwiaGVpZ2h0IjoxMjAsImZpdCI6Imluc2lkZSIsImJhY2tncm91bmQiOnsiciI6MjU1LCJnIjoyNTUsImIiOjI1NSwiYWxwaGEiOjB9fX19",

    plan: ["Pro Plan"],
    collection: ["Native Integration"],
    category: ["Search"],
    description:
      "Zevi: AI-powered Shopify app for tailored search and filters. Leverage AI-NLP for precise results. Customize search, track with analytics, merchandise effectively, and rank products based on performance. Streamline campaigns with redirection. What is Zevi? Enhance product discovery via product filters, instant search & category filters to boost your sales. Customise navigation, product filter and search to help customers find what they're looking for, quickly with effortless setup with your store theme. Key Features and Services: • Collection page filters for all pages: Easy-to-use and customisable search bar • Customised Product recommendations and ranking to maximize Revenue • Search analytics dashboard to optimise product searches and listing • Context-based search with inbuilt Spell-check, Autocomplete, & Synonym modules • Rule-based merchandising & redirection to increase your sales",
    titleClasses:
      "font-bold text-md mb-2 overflow-hidden whitespace-nowrap   h-full  -mt-5 ml-0",
  },
];

const getMatchedCardData = {
  id: 0,
  title: "Let us match you",
  logo: null,
  description:
    "Appbrew will do all the work to connect you with the best Tech Partner.",
  plan: ["Basic"],
  collection: ["Native Integration"],
  category: ["Returns"],
};

const cardsPerPage = 11;

const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    collections: [],
    categories: [],
    plan: [],
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [filteredCards, setFilteredCards] = useState(allCardsData);

  useEffect(() => {
    let updatedCards = allCardsData.filter((card) => {
      const matchesSearch = card.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

      // FIX: Changed .some() to .every() for AND logic
      const matchesCollections =
        filters.collections.length === 0 ||
        filters.collections.every((filterCollection) =>
          card.collection.includes(filterCollection)
        );

      // FIX: Changed .some() to .every() for AND logic
      const matchesCategories =
        filters.categories.length === 0 ||
        filters.categories.every((filterCategory) =>
          card.category.includes(filterCategory)
        );

      // FIX: Changed .some() to .every() for AND logic
      const matchesPlan =
        filters.plan.length === 0 ||
        filters.plan.every((filterPlan) => card.plan.includes(filterPlan));

      return (
        matchesSearch && matchesCollections && matchesCategories && matchesPlan
      );
    });

    setFilteredCards(updatedCards);
    setCurrentPage(1);
  }, [searchQuery, filters]);

  const indexOfLastCard = currentPage * cardsPerPage;
  const indexOfFirstCard = indexOfLastCard - cardsPerPage;
  const currentCards = filteredCards.slice(indexOfFirstCard, indexOfLastCard);

  const totalPages = Math.ceil(filteredCards.length / cardsPerPage);

  const handleFilterChange = (type, value) => {
    setFilters((prevFilters) => {
      const newValues = prevFilters[type].includes(value)
        ? prevFilters[type].filter((item) => item !== value)
        : [...prevFilters[type], value];
      return { ...prevFilters, [type]: newValues };
    });
  };

  const handlePageChange = (direction) => {
    if (direction === "prev" && currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    } else if (direction === "next" && currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handleClearAllFilters = () => {
    setFilters({
      collections: [],
      categories: [],
      plan: [],
    });
    setSearchQuery("");
  };

  const isAnyFilterActive =
    searchQuery.length > 0 ||
    filters.collections.length > 0 ||
    filters.categories.length > 0 ||
    filters.plan.length > 0;

  const allActiveFilters = [
    ...filters.collections,
    ...filters.categories,
    ...filters.plan,
    ...(searchQuery ? [searchQuery] : []),
  ];

  return (
    <div className="container mx-auto p-6">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-1/4">
          <Filter onFilterChange={handleFilterChange} filters={filters} />
        </div>

        <div className="w-full md:w-3/4">
          <div className="w-full">
            <div className="relative -ml-10 mb-6">
              <div className="absolute inset-y-0 left-4 flex items-center pl-4 pointer-events-none text-gray-400">
                <CiSearch size={24} />
              </div>
              <input
                type="text"
                placeholder="Search by name, service or phrases"
                className="w-full px-8 py-3 ml-7 text-lg border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {isAnyFilterActive && (
              <>
                <div className="flex justify-between items-center -mt-5 mb-4">
                  <div className="text-gray-600 font-medium">
                    {filteredCards.length} results
                  </div>
                  <button
                    onClick={handleClearAllFilters}
                    className="text-blue-500 hover:text-blue-700 font-medium transition-colors"
                  >
                    Clear all
                  </button>
                </div>
                <div className="flex flex-wrap gap-2 mb-6">
                  {allActiveFilters.map((filter) => (
                    <div
                      key={filter}
                      className="flex items-center bg-gray-200 text-gray-700 text-sm px-3 py-1 rounded-full"
                    >
                      {filter}
                      <button
                        onClick={() => {
                          if (filters.collections.includes(filter)) {
                            handleFilterChange("collections", filter);
                          } else if (filters.categories.includes(filter)) {
                            handleFilterChange("categories", filter);
                          } else if (filters.plan.includes(filter)) {
                            handleFilterChange("plan", filter);
                          } else if (searchQuery === filter) {
                            setSearchQuery("");
                          }
                        }}
                        className="ml-2 text-gray-500 hover:text-gray-800"
                      >
                        <IoClose size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {filteredCards.length === 0 && isAnyFilterActive ? (
            <div className="flex flex-col items-center justify-center">
              <div className="w-full md:w-4/4 flex flex-col items-start justify-center p-4 mb-4 bg-gray-50 border border-gray-200 rounded-lg shadow-sm mx-auto">
                <div className="flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-gray-600"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" />
                  </svg>
                  <div className="text-left">
                    <h4 className="font-bold text-xl text-gray-800 mb-0">
                      No results found.
                    </h4>
                    <p className="text-gray-500">
                      Try searching for another word or phrase
                    </p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card key={getMatchedCardData.id} data={getMatchedCardData} />
              </div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card key={getMatchedCardData.id} data={getMatchedCardData} />
                {currentCards.map((card) => (
                  <Card key={card.id} data={card} />
                ))}
              </div>
              {filteredCards.length > cardsPerPage && (
                <div className="flex justify-between items-center mt-8">
                  <button
                    onClick={() => handlePageChange("prev")}
                    disabled={currentPage === 1}
                    className={`p-3 border border-gray-300 rounded-md transition-colors ${
                      currentPage === 1
                        ? "text-gray-400 cursor-not-allowed"
                        : "hover:bg-gray-100 text-gray-700"
                    }`}
                  >
                    <PiArrowLeftBold size={20} />
                  </button>
                  <div className="text-gray-700 font-medium">
                    {filteredCards.length} results - Page {currentPage} of{" "}
                    {totalPages}
                  </div>
                  <button
                    onClick={() => handlePageChange("next")}
                    disabled={currentPage === totalPages}
                    className={`p-3 border border-gray-300 rounded-md transition-colors ${
                      currentPage === totalPages
                        ? "text-gray-400 cursor-not-allowed"
                        : "hover:bg-gray-100 text-gray-700"
                    }`}
                  >
                    <PiArrowRightBold size={20} />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
