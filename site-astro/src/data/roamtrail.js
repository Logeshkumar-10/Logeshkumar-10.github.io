export const app = 'https://roamtrail.in/';
// A link from this portfolio to the app website, tagged so the app site's analytics shows where the visit came from.
// `content` names the link: it separates the buttons and videos on the same page in the report.
export const tagged = (path, content) =>
  `${app}${path}?utm_source=portfolio&utm_medium=referral&utm_campaign=roamtrail_case_study&utm_content=${content}`;
export const links = [
  [app, 'App website'],
  ['https://play.google.com/store/apps/details?id=com.logesh.roamtrail', 'Google Play'],
  [`${app}docs/`, 'Guides'],
  [`${app}videos/`, 'Videos'],
];
export const updated = '26 December 2026';
