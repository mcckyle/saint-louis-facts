![Workflow Status](https://github.com/mcckyle/saint-louis-facts/actions/workflows/ci.yml/badge.svg)
[![License](https://img.shields.io/badge/License-MIT-blue)](./LICENSE)

# Saint Louis Facts

Discover the history, culture, architecture, and character of **Saint Louis, Missouri** through an
interactive collection of fascinating local facts.

[Explore Saint Louis Facts](https://mcckyle.github.io/saint-louis-facts/#top)

## Overview

Saint Louis Facts celebrates the stories and traditions that make the Gateway to the West
remarkable. From historic landmarks and architectural achievements to local culture and
community, the project offers an approachable way to discover more about the city.

## Features

- **Curated Facts**: Explore historical and cultural facts about Saint Louis.
- **Random Discovery**: Reveal a randomly selected fact with an interactive experience.
- **Responsive Design**: Enjoy a consistent experience across desktop and mobile devices.
- **Source References**: Explore supporting resources accompanying individual facts.
- **Accessibility**: Semantic markup and reduced-motion support.

## Technology

| Technology | Purpose |
| --- | --- |
| [React](https://react.dev/) | Component-based user interface  |
| [Vite](https://vite.dev/) | Development server and production builds |
| JavaScript | Application functionality |
| CSS | Responsive styling and visual design  |
| Motion | Interface animations and transitions |
| Vitest | Component testing |
| GitHub Actions | Continuous integration |
| GitHub Pages | Application hosting |

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm

### Installation

Clone the repository:
   ```bash
   git clone https://github.com/mcckyle/saint-louis-facts.git
   ```
   
Navigate into the project directory:
   ```bash
   cd saint-louis-facts
   ```

Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the Vite development server:
   ```bash
   npm run dev
   ```

Open the URL provided by Vite, typically:
   ```bash
   http://localhost:5173/saint-louis-facts/
   ```

The application will automatically reload as you make changes.

## Project Structure

```
saint-louis-facts/
│
├── public/
│   └── saint-louis-facts-favicon-02032026.svg
│
├── .github/
│   ├── workflows/
│   │   ├── ci.yml             # Github Actions config.
│   │   └── format-code.yml
│   └── dependabot.yml
│
├── src/
│   ├── components/
│   │   ├── Header/
│   │   │   ├── Header.jsx
│   │   │   └── Header.css
│   │   │
│   │   ├── Intro/
│   │   │   ├── Intro.jsx
│   │   │   └── Intro.css
│   │   │
│   │   ├── FunFactsList/
│   │   │   ├── FunFactsList.jsx
│   │   │   └── FunFactsList.css
│   │   │
│   │   ├── Interactive/
│   │   │   ├── Interactive.jsx
│   │   │   └── Interactive.css
│   │   │
│   │   └── Footer/
│   │       ├── Footer.jsx
│   │       └── Footer.css
│   │ 
│   ├── __mocks__/
│   │   ├── fileMock.js
│   │   └── styleMock.js
│   │
│   ├── data/
│   │   └── facts.js
│   │
│   ├── __tests__/
│   │   ├── Header.test.jsx
│   │   ├── Intro.test.jsx
│   │   ├── FunFactsList.test.jsx
│   │   ├── Interactive.test.jsx
│   │   └── Footer.test.jsxx
│   │
│   ├── assets/
│   │   └── images/
│   │       └── gateway-arch-background.jpg
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── package.json              # Project metadata 
├── package-lock.json         # Project dependencies
├── .gitignore                # Project configuration
├── vite.config.js            # Project configuration
├── vitest.setup.js           # Project configuration
├── eslint.config.js          # Project configuration
├── index.html                # Project documentation
├── README.md                 # Project documentation
└── LICENSE                   # Project documentation
```

## Deployment

The application is hosted on **GitHub Pages**.

Continuous integration is managed through GitHub Actions, which automates project checks
and build workflows.

- [Live application](https://mcckyle.github.io/saint-louis-facts/#top)
- [GitHub Repository](https://github.com/mcckyle/saint-louis-facts)
- [Workflow Status](https://github.com/mcckyle/saint-louis-facts/actions/workflows/ci.yml/badge.svg)

## Contributing

Contributions and suggestions are welcome.

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature-name`).
3. Commit your changes (`git commit -am 'Add feature description'`).
4. Push your branch (`git push origin feature-name`).
5. Open a Pull Request describing your changes.

## License

This project is licensed under the [MIT License](LICENSE).

## Acknowledgements

- **React** - for powering a dynamic and modern user experience.
- **CSS** - for bringing structure and styles to the application's design.
- **Vite** - for a lightning-fast and efficient development workflow.
- **Saint Louis** - for the plethora of history and culture, as well as serving as the backdrop for this project and a source of endless inspiration.
