import { matchPath } from 'react-router-dom';

// Page chunks and route table. See AppRoutes.jsx for how they are rendered.
export const loaders = {
  App: () => import('./App.jsx'),
  PrepOne: () => import('./PrepOne.jsx'),
  CoachOne: () => import('./CoachOne.jsx'),
  About: () => import('./pages/About.jsx'),
  Blog: () => import('./pages/Blog.jsx'),
  TestManagement: () => import('./pages/TestManagement.jsx'),
  StudentAnalytics: () => import('./pages/StudentAnalytics.jsx'),
  AIEvaluation: () => import('./pages/AIEvaluationWorkflow.jsx'),
  InstituteOperations: () => import('./pages/InstituteOperations.jsx'),
  BookDemo: () => import('./pages/BookDemo.jsx'),
  MockTest: () => import('./pages/MockTest.jsx'),
  PYQs: () => import('./pages/pyq.jsx'),
  AutoScoreAI: () => import('./pages/AutoScoreAI.jsx'),
  RevisionNotes: () => import('./pages/Revision.jsx'),
  ArticlePage: () => import('./pages/ArticlePage.jsx'),
  TermsOfService: () => import('./pages/Terms.jsx'),
  PrivacyPolicy: () => import('./pages/Privacy.jsx'),
  Workshops: () => import('./pages/Workshops.jsx'),
  WorkshopRegister: () => import('./pages/WorkshopRegister.jsx'),
  StudyHub: () => import('./pages/StudyHub.jsx'),
  PercentageCalculator: () => import('./pages/PercentageCalculator.jsx'),
  Contact: () => import('./pages/Contact.jsx'),
  NotFound: () => import('./pages/NotFound.jsx'),
};

export const ready = {};

export function registerPages(pages) {
  Object.assign(ready, pages);
}

// [path, page name, props]. Aliases of /blog redirect instead of rendering a duplicate page.
export const PAGE_ROUTES = [
  ['/', 'App'],
  ['/prepone', 'PrepOne'],
  ['/coachone', 'CoachOne'],
  ['/about', 'About'],
  ['/blog', 'Blog'],
  ['/test-management', 'TestManagement'],
  ['/student-analytics', 'StudentAnalytics'],
  ['/ai-evaluation', 'AIEvaluation'],
  ['/institute-operations', 'InstituteOperations'],
  ['/book-demo', 'BookDemo'],
  ['/prepone/mock-tests', 'MockTest'],
  ['/prepone/pyqs', 'PYQs'],
  ['/prepone/ai-evaluation-students', 'AutoScoreAI'],
  ['/prepone/revision-notes', 'RevisionNotes'],
  ['/workshops', 'Workshops'],
  ['/workshops/register', 'WorkshopRegister'],
  ['/bihar-board/class-12', 'StudyHub', { level: 12 }],
  ['/bihar-board/class-10', 'StudyHub', { level: 10 }],
  ['/tools/board-percentage-calculator', 'PercentageCalculator'],
  ['/contact', 'Contact'],
  ['/study-material/:slug', 'ArticlePage'],
  ['/blogs/:slug', 'ArticlePage'],
  ['/terms-of-service', 'TermsOfService'],
  ['/privacy-policy', 'PrivacyPolicy'],
];
export const REDIRECTS = [['/blogs', '/blog'], ['/study-material', '/blog']];

// Load the chunk for the page at `pathname` so the first browser render can hydrate synchronously.
export async function preloadRoute(pathname) {
  const match = PAGE_ROUTES.find(([path]) => matchPath({ path, end: true }, pathname));
  const name = match ? match[1] : 'NotFound';
  if (!ready[name]) ready[name] = (await loaders[name]()).default;
}

