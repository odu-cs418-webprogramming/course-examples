# Using GitHub for your coursework

Use this repository to study the module examples, and keep your own application in a separate project repository. Your project should show how you apply the concepts, make design decisions, and verify your work. Follow the repository visibility and submission requirements in Canvas.

Practice changes in your local copy of the course examples do not need to be submitted. Use them to experiment and develop your programming skills, then apply what you have learned to your class project.

## Get the course examples

I maintain the examples in [odu-cs418-webprogramming/course-examples](https://github.com/odu-cs418-webprogramming/course-examples). Each module has a README with setup and practice instructions for its examples. Follow the [Getting Started guide](../GETTING_STARTED.md) to install Git, VS Code and Node.js, clone or download the repository, and open the correct folder in VS Code.

If the repository is private, sign in to GitHub with an account that has been granted access. A permission-related 404 does not mean that the module folder is missing. The repository and module URLs stay the same when public access is enabled.

Keep all module folders and `docs/` together so documentation links and shared learning references work. The repository root contains `README.md`, `GETTING_STARTED.md`, `.gitignore`, `.nvmrc`, `docs/`, and `module-01/` through `module-08/`. Clone the repository once. Module 1 contains Git and architecture practice and a runnable bookstore review demo.

If you use GitHub Desktop, choose **File → Clone repository → URL**, enter `https://github.com/odu-cs418-webprogramming/course-examples`, and select your local coursework directory.

If you downloaded the ZIP instead of cloning, download and extract a fresh copy to obtain later updates. Keep any practice changes you wish to preserve in your separate project folder.

## Receive course updates

Keep the cloned course examples as a reference copy. From the root of that clone, check for local edits before updating:

```powershell
git status --short
git pull --ff-only
```

Run the pull command only after you have saved your experiments elsewhere and the reference copy is clean. `--ff-only` permits an update that moves your branch forward without creating a merge commit. If Git reports local changes or diverged history, stop and ask for help; do not discard your work to force an update. After pulling, read any changed module instructions and rerun `npm ci` in affected package directories if their lockfiles changed. Your private `.env` settings remain local.

Develop your assessed application in your own project repository. Use the course module examples to understand and adapt a feature, then commit the tested change in your own project. Course updates do not automatically become changes in your project.

## Maintain your project repository

Develop your project incrementally. After you implement and test a feature, make a focused commit with a message that explains the change. Continue improving the same application through the modules instead of replacing it with each reference example.

Include your source, tests, README, `package.json`, `package-lock.json`, `.gitignore`, and safe `.env.example` templates. Your README should explain what the app does, how to run it, which features work, how you tested them, and any remaining limitations.

Keep `.env`, passwords, API keys, session secrets, real user data, `node_modules`, generated `dist` files, and logs out of your commits. The course `.gitignore` provides a starting point; check the rules again if you change your project's folder structure. Git ignore rules do not filter files you manually select for a browser upload.

## Review before committing

From your project repository, inspect the selected files and changes:

```powershell
git status --short --untracked-files=all
git diff
git diff --cached
```

Run `git check-ignore -v` with the path to a local `.env` file to confirm that Git ignores it. Keep `.env.example` available to commit with placeholders only. An ignore rule does not remove a secret from an existing commit. See [GitHub's ignore-file documentation](https://docs.github.com/en/get-started/git-basics/ignoring-files).

## Submit your work

Use the repository link and submission format requested in Canvas. Confirm that I can access your repository and any required recording or hosted application. Keep the submitted revision identifiable with a commit hash or the release/tag specified by the assignment. Explain your implementation and report your own test results, including any checks you could not complete.
