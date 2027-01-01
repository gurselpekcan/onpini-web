// The listings are live (founder, 2027-01-01: "we officially are on the Play Store and Apple Store"): the badges
// are real links and the big Join button is "Get the app" on that phone. An empty link here brings back
// "Coming soon on" for that store, and the line about the apps being on their way.
export const STORE = {
  ios: "https://apps.apple.com/app/id6834126140",
  android: "https://play.google.com/store/apps/details?id=com.onpini.app",
};

export const joinHref = (userAgent: string): string =>
  /iPhone|iPad|iPod/.test(userAgent) ? STORE.ios : /Android/.test(userAgent) ? STORE.android : "";
