README.txt — CSCI 3172 Lab 5

Author: Sairaj Jadhav (B00925707)
Course: CSCI 3172 — Web Computing
Term: Fall 2025
Assignment: Lab 5 — Personal Developer Portfolio
Instructor: 

GitLab URL: https://git.cs.dal.ca/sjadhav/csci-3172.git

Netlify URL: https://glittery-bunny-341367.netlify.app/

1. Overview

This Lab 5 project is a personal developer portfolio website which I built using React, Vite, React Router, and Bootstrap 5.
The portfolio includes three main pages:

Home — Introduction and Hero section

About — Education, Experience, Skills, and a Personal Profile section

Projects — Showcasing Academic, Personal, and Internship projects

The project implements a terminal-style UI, responsive layout, 404 routing, WCAG accessibility practices, and unit testing using Vitest.

The site has been fully deployed online and version-controlled through GitLab.

2. How to Build / Run the Application
Local Setup
npm install
npm run dev

Access at:

http://localhost:5173

Build for Deployment
npm run build

3. Cross-Browser Compatibility & W3C Compliance

The website’s HTML was validated using the W3C Markup Validator (validator.w3.org) using the “Validate by Direct Input” method.
The document passed successfully with:

No errors

No warnings

Only informational notes regarding XHTML-style self-closing tags, which are valid for React/Vite

The website was tested in the following browsers:

1 - Google Chrome

2 - Mozilla Firefox

3 - Microsoft Edge

Routing, layout, and interactive components render consistently with no layout distortion or accessibility differences.

4. Version Control (GitLab)

The full project has been pushed to a GitLab repository.

Instructor and TA have been granted Maintainer access on GitLab, as required.

5. Deployment

The portfolio website has been deployed on Netlify.

6. Accessibility (WCAG) Requirements

This project intentionally integrates multiple WCAG-aligned accessibility features:

1. Semantic HTML Structure

<header>, <nav>, <main>, and <footer> used consistently

Improves screen-reader navigation

2. ARIA Attributes

role="navigation" and aria-label="Main Navigation" added to navbar

Theme toggle includes:

aria-label="Toggle between dark and light mode"

aria-pressed="true/false"

3. Keyboard Accessibility

Custom global focus styling added:

:focus {
  outline: 2px solid #00ff9a !important;
  outline-offset: 3px;
}

4. Alt Text

Every image—including the About page profile image—includes descriptive alt text.

5. Color Contrast

Dark + neon accent theme meets contrast standards

6. Responsive Design

Bootstrap grid ensures accessibility across devices and screen sizes.

7. Unit Testing

Unit tests were written using Vitest and React Testing Library.

Files Tested

Header.test.jsx

Verifies the navigation links render correctly inside a router context

Home.test.jsx

Ensures the hero section, introduction text, and CTA buttons appear correctly

How Components Were Isolated

Components were wrapped in MemoryRouter to simulate routing

No backend, database, or external API calls exist—components operate independently

Result

All tests passed successfully

No component fixes were required beyond initial implementation

8. Advanced Bootstrap Features Used

Responsive grid system (row, col-lg-6, col-md-4)

Cards with styled borders and hover elevation

Badges for tech stack icons

Accordion component (Bootstrap collapse)

Dark/light mode toggle integrated with Bootstrap - couldn't complete this in time, will implement this in continuation 

Responsive navbar with mobile collapse

9. Additional Functionality Implemented

1. Dark / Light Mode Toggle - will implement in future

Saves user preference in component state

Applies theme via body.light-mode

Fully accessible with ARIA

2. 404 NotFound Page

Handles unknown routes gracefully

3. Animated Hero Introduction

Using custom CSS:

.fade-in-up {
  opacity: 0;
  transform: translateY(12px);
  animation: fadeUp 0.6s ease-out forwards;
}

10. References/Sources Used

The following documentation/resources were used while developing the project:

[1] Meta Platforms, Inc., React Documentation. Available: https://react.dev/

[2] Remix Software, Inc., React Router Documentation. Available: https://reactrouter.com/

[3] Bootstrap Team, Bootstrap 5 Documentation. Available: https://getbootstrap.com/

[4] W3C, W3C Markup Validation Service. Available: https://validator.w3.org/

[5] Mozilla Foundation, MDN Web Docs: ARIA Labels & Semantic HTML. Available: https://developer.mozilla.org/

[6] Netlify, Inc., Netlify Documentation – Single-Page Application Routing. Available: https://docs.netlify.com/

[7] Vite Team (Evan You et al.), Vite Official Documentation. Available: https://vitejs.dev/

[8] Icons8 LLC, “Water Element Icon,” Icons8. Available: https://img.icons8.com/color/48/water-element.png


11. AI Tools Declaration

AI tools (including ChatGPT) were used strictly for guidance, explanation, debugging assistance, and improving accessibility compliance.
All code placed in this project was written by me.

12. Academic Integrity Statement

I certify that the work submitted in this assignment is entirely my own and complies with Dalhousie University's Academic Integrity policies.
Any external references have been provided in the Sources section.

13. Acknowledgments:

Dalhousie CSCI 3172 course materials for the lab specification
Dalhousie CSCI 2170 used for design priniciples and code validation and React principles
Dalhousie CSCI 1170 used for css principles and html structure 