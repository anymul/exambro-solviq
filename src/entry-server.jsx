import React from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import AppRoutes from './AppRoutes.jsx';
import { registerPages } from './routes.js';
import { registerArticles } from './data/articles.js';

// Prerendering needs every article body in memory; the browser loads them one at a time instead.
registerArticles(import.meta.glob('./data/articles-built/*.json', { eager: true, import: 'default' }));

// Prerender renders synchronously, so every page is registered up front.
const modules = import.meta.glob(['./App.jsx', './PrepOne.jsx', './CoachOne.jsx', './pages/*.jsx'], { eager: true, import: 'default' });
const byFile = (f) => modules[f];
registerPages({
  App: byFile('./App.jsx'),
  PrepOne: byFile('./PrepOne.jsx'),
  CoachOne: byFile('./CoachOne.jsx'),
  About: byFile('./pages/About.jsx'),
  Blog: byFile('./pages/Blog.jsx'),
  TestManagement: byFile('./pages/TestManagement.jsx'),
  StudentAnalytics: byFile('./pages/StudentAnalytics.jsx'),
  AIEvaluation: byFile('./pages/AIEvaluationWorkflow.jsx'),
  InstituteOperations: byFile('./pages/InstituteOperations.jsx'),
  BookDemo: byFile('./pages/BookDemo.jsx'),
  MockTest: byFile('./pages/MockTest.jsx'),
  PYQs: byFile('./pages/pyq.jsx'),
  AutoScoreAI: byFile('./pages/AutoScoreAI.jsx'),
  RevisionNotes: byFile('./pages/Revision.jsx'),
  ArticlePage: byFile('./pages/ArticlePage.jsx'),
  TermsOfService: byFile('./pages/Terms.jsx'),
  PrivacyPolicy: byFile('./pages/Privacy.jsx'),
  Workshops: byFile('./pages/Workshops.jsx'),
  WorkshopRegister: byFile('./pages/WorkshopRegister.jsx'),
  StudyHub: byFile('./pages/StudyHub.jsx'),
  PercentageCalculator: byFile('./pages/PercentageCalculator.jsx'),
  Contact: byFile('./pages/Contact.jsx'),
  ExamDates: byFile('./pages/ExamDates.jsx'),
  TheoryMarksCalculator: byFile('./pages/TheoryMarksCalculator.jsx'),
  RevisionPlanner: byFile('./pages/RevisionPlanner.jsx'),
  CoachOneGuide: byFile('./pages/CoachOneGuide.jsx'),
  CoachOneSchools: byFile('./pages/CoachOneSchools.jsx'),
  CoachOneSchoolsPricing: byFile('./pages/CoachOneSchoolsPricing.jsx'),
  CoachOneBlog: byFile('./pages/CoachOneBlog.jsx'),
  Trust: byFile('./pages/Trust.jsx'),
  NotFound: byFile('./pages/NotFound.jsx'),
});

export function render(url) {
  const helmetContext = {};
  const appHtml = renderToString(
    <HelmetProvider context={helmetContext}>
      <MemoryRouter initialEntries={[url]}>
        <AppRoutes />
      </MemoryRouter>
    </HelmetProvider>
  );

  return {
    appHtml,
    helmet: helmetContext.helmet,
  };
}
