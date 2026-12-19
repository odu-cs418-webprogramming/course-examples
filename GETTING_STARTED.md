# Getting started with CS418/518 course examples

Complete this guide in Module 1. You will use the same tools and repository throughout the eight modules. You can return to this page whenever you need help setting up a terminal or running an example.

The course examples are for your reference and practice. Run them, experiment with the code, and try your own changes locally. You do not need to submit these practice changes. The experience will help you develop stronger programming skills and build your own class project. Follow the Canvas assignment instructions for what to submit.

## 1. Install your development tools

You need four tools and a web browser.

| Tool | Purpose |
| --- | --- |
| Git | Downloads repositories and tracks changes to your project. |
| Visual Studio Code (VS Code) | The editor where you read, write, and run code. |
| Node.js | Runs JavaScript outside the browser. The course uses version 24.x. |
| npm | Installs project libraries and runs commands defined in `package.json`. It comes with Node.js. |
| Chrome | Opens the local application and provides developer tools for inspecting web requests. |

### Install Git

Git tracks your local files and commits. GitHub hosts repositories online. You will use GitHub for your class project, so sign in to your existing [GitHub account](https://github.com/) or create one if needed.

1. Visit [Git downloads](https://git-scm.com/downloads) and select your operating system.
2. On Windows, download the Git for Windows installer for your computer and follow the installation prompts. The default options work for this course.
3. On macOS, open the built-in Terminal app and run `git --version`. If macOS offers to install the command-line developer tools, complete that installation. You can also follow the [Git installation instructions for macOS](https://git-scm.com/download/mac).

### Install VS Code

1. Visit [VS Code downloads](https://code.visualstudio.com/Download) and choose the installer for Windows or macOS.
2. On Windows, run the installer. On macOS, open the downloaded disk image or archive and move Visual Studio Code into Applications.
3. Launch Visual Studio Code. You will use its integrated terminal for this course.

### Install Node.js and npm

1. Visit [Node.js downloads](https://nodejs.org/en/download) and select a **24.x LTS** release from the version list. Select your operating system and processor. Choose the prebuilt installer for Windows (`.msi`) or macOS (`.pkg`).
2. Run the downloaded installer. Keep npm and the option to add Node.js to your system path enabled if those choices appear.
3. Close and reopen VS Code after installation so its terminal recognizes the new tools. You do not need to install npm separately.

## 2. Open the VS Code terminal and check your installation

1. Launch VS Code and select **Terminal > New Terminal** from the top menu. The terminal panel opens near the bottom of your window. The flashing cursor is where you type commands.
2. On Windows, use PowerShell. On macOS, use the default zsh terminal. The dropdown next to the terminal's `+` button lets you choose your shell.
3. Type each command below on its own line and press Enter after each one. Copy the command only, without the terminal prompt.

```bash
git --version
node --version
npm --version
```

You should see a Git version, a Node version that starts with `v24.`, and an npm version number. For example, `v24.12.0` is a Node 24 release. Your patch and npm versions may differ. If a command fails, see [Troubleshooting](#8-troubleshooting) below before continuing.

If PowerShell reports that it cannot load `npm.ps1`, try `npm.cmd --version`. If it works, replace `npm` with `npm.cmd` in the course commands on your Windows terminal.

Before making your first Git commit, set your commit identity in the terminal if you have not done so already. Replace the example name and email address below with your own. You can use the private GitHub-provided noreply address from your GitHub email settings.

```bash
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"
```

Git uses these values to identify your commits. You will sign in to your GitHub account separately when GitHub requires authentication for your class project.

## 3. Download the course examples once

Create a folder named `CS418` in your Documents folder using File Explorer (Windows) or Finder (macOS). In VS Code, choose **File > Open Folder**, select that empty `CS418` folder, then choose **Terminal > New Terminal**.

Run these two commands in the new terminal:

```bash
git clone https://github.com/odu-cs418-webprogramming/course-examples.git
cd course-examples
```

`git clone` downloads the repository into a new `course-examples` folder. `cd` moves the terminal into that folder. Clone it once and continue to use that copy throughout the course.

The clone is complete when Git finishes downloading the files and the terminal returns to its prompt. If you already downloaded the examples, open your existing copy and continue from there.

Now choose **File > Open Folder** in VS Code again, select the newly created `course-examples` folder inside `CS418`, and open it. Select Explorer in the left sidebar. You should see `README.md`, `docs/`, and `module-01/` through `module-08/`. The top-level folder containing those items is the **repository root**.

You can also use the green **Code > Download ZIP** option on the [course GitHub repository](https://github.com/odu-cs418-webprogramming/course-examples). Extract the ZIP completely, then open the extracted `course-examples-main` folder in VS Code. A ZIP copy has no Git history and cannot receive updates using `git pull`.

## 4. Find the correct folder in the terminal

The current folder determines which files and commands your terminal can find. Opening a file in the editor does not move the terminal to that file's folder.

| What you want to do | Windows PowerShell | macOS Terminal |
| --- | --- | --- |
| Show your current folder | `Get-Location` (or `pwd`) | `pwd` |
| List files and folders | `Get-ChildItem` (or `ls`) | `ls` |
| Enter a folder | `cd module-02` | `cd module-02` |
| Move up one level | `cd ..` | `cd ..` |
| Enter a path containing spaces | `cd "My Projects"` | `cd "My Projects"` |
| Clear the terminal display | `cls` | `clear` |

For example, open a new terminal from the `course-examples` root, then check that `pwd` ends in `course-examples` or `course-examples-main`. Run:

```bash
cd module-02/react-events
pwd
ls
```

The displayed path should end with `module-02/react-events` (Windows uses backslashes). You should see `package.json`, `package-lock.json`, and `src`. This is the React app's folder. To return to the repository root from here, run `cd ../..`.

You can also navigate visually. In VS Code's Explorer, right-click the folder an instruction names and select **Open in Integrated Terminal**. That creates a terminal already in that folder. Use this method whenever you are unsure of the path. In each module README, commands described as starting at the repository root assume that you begin inside `course-examples` or your extracted ZIP folder.

## 5. Install and run an example

The module README specifies the commands for its example. Here is what the common commands mean:

| Command | Purpose |
| --- | --- |
| `npm ci` | Downloads the recorded dependencies into `node_modules` using `package-lock.json`. |
| `npm ci --include=dev` | Also includes development tools such as Vite and ESLint. |
| `npm run dev` | Starts the development server defined by the project. |
| `npm start` | Runs the project's `start` script. |
| `npm test` | Runs the project's tests, if defined. |
| `npm run build` | Creates a production build, if the project provides this script. |
| `npm run` | Lists the available scripts for the current package. |
| `npm ci --prefix server` | Installs the dependencies described in the `server` subfolder while the terminal stays in the parent folder. |
| `npm run dev --prefix client` | Runs the `client` subfolder's development script while the terminal stays in the parent folder. |

Use the exact command specified in the module README. The course repository root is a collection of independent projects. It has no shared `npm install` or `npm start` command. Running `npm ci` in a directory without the required package files will fail. Module 1's bookstore demo only uses built-in Node.js features and needs no npm installation step.

When npm installs dependencies successfully, you should see a summary of the installed packages and the terminal prompt will return. Installation can take a few minutes. Read any error message before moving to the next command. When a command starts a development server, the terminal normally remains busy until you stop that server.

After you start a server, leave its terminal running. Read the terminal for a URL such as `http://localhost:5173`, then enter that address in Chrome's address bar. `localhost` refers to your own computer. The browser can reach the example only while its server is running, and the address may differ between modules.

When you finish, select that terminal and press **Ctrl+C** on either operating system to stop the server. If you have both a client and a server running, stop both. Before switching modules, stop the previous module's servers to free their ports.

### Use two terminals for a frontend and backend

Modules 4–8 normally run Express and React at the same time. Open the module's `task-app` folder in an integrated terminal by right-clicking it in Explorer. Start the backend using the module's command. Then right-click the same `task-app` folder again and choose **Open in Integrated Terminal**. Start the frontend in that second terminal. You can select each terminal by its name in the terminal panel. Keep both running while testing the app. Follow the exact commands and browser address in the module README.

### Test with two browser accounts

For the account-isolation exercises in Modules 4–8, use your regular Chrome window for the first account. Open a new Incognito window from Chrome's three-dot menu and enter the same application URL for the second account. The two windows have separate session cookies, so you can test which tasks each account can access. Open the signup verification link in the browser window for that account (you can copy the link from the email into the Incognito address bar), then complete the sign-in code in the same window. Close the Incognito window when you finish.

## 6. Understand environment files

Starting with Module 3, some examples need private configuration in a file named `.env`. When you reach a module that requires it, make a local copy of its `.env.example` template. Open the terminal in the folder that contains `.env.example`, or use the path specified in the module README.

Windows PowerShell:

```powershell
if (!(Test-Path .env)) { Copy-Item .env.example .env }
```

macOS (zsh or Bash):

```bash
if [ ! -f .env ]; then cp .env.example .env; fi
```

These commands preserve a `.env` file you already configured. In VS Code Explorer, select `.env`, enter the values requested by the module README, and save the file. The template contains example values. Your own database and email credentials belong in `.env`. Check that the filename is exactly `.env` with no `.txt` extension. Restart a running server after changes to `.env`.

Keep `.env` private. The course repository includes a `.gitignore` file that excludes local environment files. Use the [database setup](docs/DATABASE_SETUP.md) and [Mailgun authentication setup](docs/AUTHENTICATION.md) when the module requires those services.

## 7. Select your module

After completing this one-time setup, follow the README for the module you are studying.

| Module | Example folder | Setup and run instructions |
| --- | --- | --- |
| 1 | `module-01/bookstore-review` | [Git and the bookstore demo](module-01/README.md) |
| 2 | `module-02/react-events` | [React Campus Events](module-02/README.md) |
| 3 | `module-03/task-api` | [Express and MongoDB API](module-03/README.md) |
| 4 | `module-04/task-app` | [Accounts and task application](module-04/README.md) |
| 5 | `module-05/task-app` | [Validation and deployment](module-05/README.md) |
| 6 | `module-06/task-app` | [Accessibility and security](module-06/README.md) |
| 7 | `module-07/task-app` | [AI-assisted task planning](module-07/README.md) |
| 8 | `module-08/task-app` | [Testing and release readiness](module-08/README.md) |

Use the [GitHub coursework guide](docs/GITHUB_SHARING.md) to receive updates to the examples and manage your separate project repository.

## 8. Troubleshooting

| What you see | What to check |
| --- | --- |
| `git`, `node`, or `npm` is not recognized | Check installation and reopen VS Code. Run the version commands again. |
| Windows says `npm.ps1` cannot be loaded | Use `npm.cmd` instead of `npm`, for example `npm.cmd ci` or `npm.cmd run dev`. |
| `ENOENT` or `Could not read package.json` | Run `pwd` and `ls` to check your current folder. Compare it with the module README. |
| Git reports that `course-examples` already exists | Open the existing repository in VS Code. If it is your course reference copy, continue using it. |
| The Node version is outside 24.x | Install the course version and reopen your terminal before installing dependencies. |
| A dependency installation fails | Confirm your internet connection, Node version, working folder, and that the repository's lockfile is present. Read the first error before retrying. |
| npm or Node prints warnings during a test | Read the final results. For the supplied Modules 5–8 check command, look for `Local checks passed.` and ensure the terminal returns without a failed test or build. |
| `EADDRINUSE` or port already in use | Stop the earlier server with Ctrl+C in its own terminal. Start the current module again. |
| Browser says it cannot connect to localhost | Confirm the required terminal or terminals are still running. Use the browser URL specified in the module README. |
| Server reports a database or mail configuration error | Open the current module's `.env` and follow the linked database or Mailgun setup guide. Check credentials privately. |

If you need help, identify the module, report the command you ran, the folder you ran it from, and the error text. You can include a screenshot of the terminal if it contains no passwords, database connection strings, API keys, or other private values.
