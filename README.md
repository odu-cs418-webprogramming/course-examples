# CS418 course examples — Modules 1–8

Welcome to the CS418 course examples. I have organized these examples to help you practice each module and apply the concepts to your own project. Start with the README for the module you are studying. Each folder runs independently, so you can focus on the current topic while referring back to earlier work.

Use these examples alongside your Canvas lessons. Check Canvas for assignments, grading criteria, and due dates. Module 1 includes Git and architecture practice and a runnable bookstore review demo. Use the [lesson-to-code map](docs/LESSON_MAP.md) to find the files and checks for each Canvas lesson.

**Practice and coursework:** The examples in this repository are provided for your reference and practice. You are encouraged to run the examples, make changes in your local copy, and experiment with the code. You do not need to submit your practice changes. Regular hands-on practice will strengthen your programming skills and help you apply what you learn to your own class project. Submit the work specified in your Canvas assignments.

## Start here in Module 1

**[Getting started — install the tools and run the course examples](GETTING_STARTED.md)**

Complete this one-time guide before running your first example. It covers Git, VS Code, Node.js 24.x, npm, downloading the repository, working with the terminal, and common setup errors on Windows and macOS. Then open the README for your current module below.

Use one reference copy of this repository throughout the course. See [the GitHub coursework guide](docs/GITHUB_SHARING.md) for receiving updates and managing your own project.

## Choose an example

| Module | Example | What is introduced | Database needed? |
| --- | --- | --- | --- |
| [1](module-01/README.md) | Git practice and bookstore review demo | Commits, repository workflow, HTTP requests and responses | No |
| [2](module-02/README.md) | React campus events | Components, props, state, forms, lists, routing | No |
| [3](module-03/README.md) | Express Task API | HTTP, CRUD, validation, MongoDB/Mongoose | Yes to run the API; no for unit tests |
| [4](module-04/README.md) | React + Task API | Verified email, login OTP, sessions, CSRF, task ownership | Yes for the full app |
| [5](module-05/README.md) | Resilient Task App | Error contracts, loading/cancellation, deployment rehearsal | Yes for the full app |
| [6](module-06/README.md) | Accessible Task App | Accessible forms/dialogs, responsive UI, security headers, CAPTCHA | Yes for full app; no for accessibility lab |
| [7](module-07/README.md) | AI-assisted Task App | Gemini mock/live planning, validation, quotas, human review | No for memory demo; yes for normal app |
| [8](module-08/README.md) | Verified Task App | Test strategy, linting, debugging, release evidence | No for memory demo and automated checks |

```text
course-examples/
├── README.md
├── GETTING_STARTED.md
├── .gitignore
├── .nvmrc
├── docs/
│   ├── COURSE_PROGRESSION.md
│   ├── AUTHENTICATION.md
│   ├── DATABASE_SETUP.md
│   ├── GITHUB_SHARING.md
│   └── VERIFICATION.md
├── module-01/  README.md + bookstore-review/
├── module-02/  README.md + react-events/ + lesson-examples/
├── module-03/  README.md + task-api/
├── module-04/  README.md + task-app/ + continuity-labs/
├── module-05/  README.md + task-app/
├── module-06/  README.md + task-app/
├── module-07/  README.md + task-app/
└── module-08/  README.md + task-app/
```

## How to learn across modules

Read [Course progression](docs/COURSE_PROGRESSION.md) before combining code. Module 3 and Module 4 differ in task fields, response shapes, validation limits, and dependency versions. Module 4 is not a drop-in replacement for Module 3. Maintain one evolving project of your own and adapt each feature deliberately. Use these module folders as reference examples as you build, test, and explain your implementation.

Modules 4–8 use **Mailgun over HTTPS**: registration sends a verification link, and password login sends a six-digit OTP. Complete [the authentication setup guide](docs/AUTHENTICATION.md) before running a normal Task App. Password recovery and authenticator/passkey enrollment remain separate extensions. Email-based two-step login is distinguished from stronger MFA in lesson 4.16.

## Configure and share safely

Copy the relevant `.env.example` to `.env` locally and fill in your own settings. Connecting the MongoDB VS Code extension does not configure the Node application. [Database setup](docs/DATABASE_SETUP.md) explains the application settings for local MongoDB and Atlas.

The root `.gitignore` covers dependency folders, generated builds, logs, and local `.env` files at every module depth while keeping `.env.example`. Install dependencies and configure your own local environment using the module instructions. Follow [Using GitHub for your coursework](docs/GITHUB_SHARING.md) to keep your project organized and your credentials private.

Use [Testing your examples](docs/VERIFICATION.md) to understand the expected checks and what you still need to verify in your own environment. Each app also includes a `README.txt` and practice notes with additional exercises. Numbered lesson references point to your Canvas course.

This repository contains our web programming exercises.
