import { COOKIE_NOTICE_RETENTION_DAYS, WAITLIST_STORAGE_KEY, WAITLIST_STORAGE_RETENTION_DAYS } from "../constants/site";

const LAST_UPDATED = "April 2026";

export const LEGAL_DOCUMENTS = [
  {
    id: "privacy",
    eyebrow: "Privacy Policy",
    title: "GoodLog — Privacy Policy",
    lastUpdated: LAST_UPDATED,
    summary:
      "What we collect, why we collect it, and how waitlist and analytics data are handled before launch.",
    intro:
      "We collect the minimum data necessary to operate the goodlog.app website and prepare the GoodLog platform for launch.",
    sections: [
      {
        title: "What we collect",
        paragraphs: [
          "Email address — only if you add yourself to the waitlist through the form on our website. It is used solely to notify you when the GoodLog platform launches or when we invite early pilot users.",
          "Analytics data — we use privacy-friendly web analytics to understand how visitors interact with the site. This can include pages visited, time spent on the site, device and browser type, referrer, and approximate geographic region. This information is processed in aggregated or pseudonymous form and is not used by GoodLog to identify you personally.",
        ],
      },
      {
        title: "Why we use this data",
        paragraphs: [
          "We use waitlist data to notify interested users about launch timing, early access, and pilot availability.",
          "We use analytics to understand which sections of the site are most useful, improve content and page structure, and make product decisions based on real audience interest before launch.",
        ],
      },
      {
        title: "What we never do",
        list: [
          "We do not sell your data.",
          "We do not use your data for advertising.",
          "We do not share personal data with unrelated third parties for marketing purposes.",
        ],
      },
      {
        title: "Email removal",
        paragraphs: [
          "You can request deletion of your email from our systems at any time by writing to security@goodlog.app. We will process the request without undue delay.",
        ],
      },
    ],
    contactLabel: "Privacy request",
  },
  {
    id: "terms",
    eyebrow: "Terms of Service",
    title: "GoodLog — Terms of Service",
    lastUpdated: LAST_UPDATED,
    summary:
      "The current rules for using the site, joining the waitlist, and interacting with GoodLog content before launch.",
    intro:
      "This website, goodlog.app, is an informational landing page. At this stage users may view information about the product and add their email address to the waitlist.",
    sections: [
      {
        title: "Use of the site",
        paragraphs: [
          "By using the site, you agree to use it only for lawful purposes and in a way that does not interfere with the availability, security, or integrity of the site.",
          "By adding your email to the waitlist, you confirm that the email address belongs to you or that you are authorised to submit it, and that you agree to receive launch-related communications from GoodLog.",
        ],
      },
      {
        title: "Analytics and essential technologies",
        paragraphs: [
          "By using the site, you acknowledge that GoodLog uses essential browser storage and privacy-friendly analytics technologies as described in the Security & Cookie Policy below.",
        ],
      },
      {
        title: "Intellectual property",
        paragraphs: [
          "All content on this site, including text, design, branding, and logo assets, is the property of GoodLog unless otherwise stated and may not be copied, reproduced, or reused without prior written permission.",
        ],
      },
      {
        title: "Availability and changes",
        paragraphs: [
          "We may update, suspend, or remove parts of the site at any time as the product evolves. We may also revise these policies from time to time, and the updated version will be posted on this page with a revised update date.",
        ],
      },
    ],
    contactLabel: "Terms request",
  },
  {
    id: "security",
    eyebrow: "Security & Cookie Policy",
    title: "GoodLog — Security & Cookie Policy",
    lastUpdated: LAST_UPDATED,
    summary:
      "Security posture, browser storage, privacy-friendly analytics, and the technologies currently used on the site.",
    intro:
      "We aim to operate goodlog.app with a security-first posture and clear disclosure of the browser technologies currently used on the site.",
    sections: [
      {
        title: "Security",
        paragraphs: [
          "The goodlog.app website transmits data over secure HTTPS connections. Access to stored waitlist data is restricted, and no payment data is collected or processed on this site.",
          "If the waitlist API is temporarily unavailable, the site can store a temporary on-device fallback entry so that the request is not immediately lost. That local fallback is limited in retention and is cleared automatically after its expiry window.",
        ],
      },
      {
        title: "Cookies and similar technologies currently in use",
        paragraphs: [
          "GoodLog currently uses a combination of browser storage and privacy-friendly analytics. We do not use advertising cookies or third-party marketing trackers.",
        ],
        inventory: [
          {
            name: "Vercel Web Analytics",
            type: "Privacy-friendly analytics",
            purpose:
              "Measures page views, navigation patterns, device class, browser, referrer, and approximate geography so we can improve the landing page and launch planning. GoodLog does not use this layer for advertising or cross-site tracking.",
            retention:
              "Processed by Vercel according to their analytics retention settings; no advertising profile is created by GoodLog and no extra marketing cookie banner is triggered by this integration.",
          },
          {
            name: "goodlog_cookie_notice_v1",
            type: "Local storage",
            purpose:
              "Remembers that you dismissed the privacy and cookie notice so we do not repeatedly show it on every visit.",
            retention: `${COOKIE_NOTICE_RETENTION_DAYS} days from dismissal.`,
          },
          {
            name: WAITLIST_STORAGE_KEY,
            type: "Local storage fallback",
            purpose:
              "Temporarily stores a waitlist request on your device only if the waitlist API cannot be reached, so the request is not lost immediately.",
            retention: `Up to ${WAITLIST_STORAGE_RETENTION_DAYS} days or until cleared by the browser/user.`,
          },
        ],
      },
      {
        title: "Managing cookies and storage",
        paragraphs: [
          "You can clear browser cookies and local storage in your browser settings at any time. Disabling analytics-related technologies will not affect the core informational content of the site.",
          "Clearing local storage may remove your dismissed notice preference and any temporary unsent waitlist fallback entry that was stored on your device.",
        ],
      },
      {
        title: "Security contact",
        paragraphs: [
          "To report a security issue, suspected vulnerability, or privacy concern, please contact security@goodlog.app.",
        ],
      },
    ],
    contactLabel: "Security request",
  },
];
