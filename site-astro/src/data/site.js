export const site = {
  name: 'Logeshkumar Sivakumar',
  url: 'https://logeshkumar.roamtrail.in',
  line: 'I build AI skills and automations, and show people how to use them.',
  email: 'elogu2001@outlook.com',
  linkedin: 'https://www.linkedin.com/in/logeshkumar-sivakumar/',
  github: 'https://github.com/Logeshkumar-10',
  cv: '/assets/Logeshkumar_Sivakumar_CV.pdf',
};

// Google Analytics 4 Measurement ID (looks like G-XXXXXXXXXX) of the portfolio's own property.
// Leave empty to load no analytics at all. The privacy page and the Content-Security-Policy follow this setting.
export const gaId = 'G-D4FQQWX3BN';

export const nav = [['/', 'Home'], ['/work/', 'Projects'], ['/about/', 'About'], ['/writing/', 'Articles'], ['/contact/', 'Contact']];

export const footer = [
  ['Site', nav],
  ['Projects', [['/work/roamtrail/', 'RoamTrail'], ['/work/report-suite/', 'Report suite'], ['/work/skills/#dataset', 'Demo Dataset Creator'], ['/work/skills/#model', 'Semantic Model Builder'], ['/work/#leads', 'Lead enrichment'], ['/work/', 'All projects', 'button']]],
  ['Elsewhere', [[site.linkedin, 'LinkedIn'], [site.github, 'GitHub'], ['https://www.kaggle.com/logeshkumar04', 'Kaggle'], [site.cv, 'CV (PDF)'], ['/privacy/', 'Privacy']]],
];
