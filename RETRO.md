# Retro

## 1. The hardest bug you hit

After adding the test and typecheck scripts to package.json by hand, `npm test` did not run at all. npm printed a JSON parse error instead of any test output. At first this looked like a problem with the test tool I had just installed, because it was the newest change I could think of. The error message, which I read with help from the AI assistant, pointed to package.json itself, at line 11. The file had no comma after the "vitest run" line, so the next entry could not be read. I added the comma, checked the comma after the closing brace of the scripts block, saved and ran the command again. All 8 tests passed. It was a very small mistake, but it stopped everything, and as a beginner with the terminal I did not know how to read the message at first. What I learned is to read the line and column in an error before guessing, and to check commas and quotes whenever I edit a JSON file by hand. Running the tests right after a change also meant I knew which edit had caused the failure.

## 2. A decision you reversed

I needed Vercel to redeploy after adding the Gemini API key, so that the live site could use it. My first plan was to press Redeploy in the Vercel dashboard. I could not find it: I opened the menu next to the environment variable, which only had options such as Edit and Delete, and I reached the delete confirmation for the key before stopping. Deleting it would have broken the AI intake. I changed the approach and made an empty git commit and pushed it, which made Vercel build the site again by itself. What changed my mind was that I already knew how to commit and push from the earlier days, while the dashboard was new to me and one wrong click could remove the key. After the redeploy I tested the text box with a support bot example, and it filled the form. The lesson for me is that when an unfamiliar screen has destructive buttons, it is better to stop and use a method I understand.

## 3. How your intake prompt evolved

Honestly, the prompt did not go through several versions. There was not enough time, and I have only one version in PROMPTS.md. I did find a weakness while testing. I typed: "we run a support bot, about 100k chats a month, with a long system prompt." I did not name any model. The request count was filled correctly as 100000, but the form also chose claude-haiku-5-5, with 150 output tokens and an 80% repeated prefix. None of these were in my sentence. A wrong current model changes the savings a lot, so a user who trusts the form without reading it would get a misleading result. The app has a review step where AI values should be checked before results are calculated, which reduces this risk, but it does not fix the guess. The next change I would make is to tell the model to leave the current model empty when it is not mentioned, require the user to choose it, and then test that same sentence again along with a few others.

## 4. How you used AI coding tools

I used Claude for most of this project. It wrote the cost engine, the tests, the CI workflow, the form and results page, the AI intake box and the drafts of most documents. It also guided me through the terminal, git and Vercel using photos of my screen, one step at a time. My part was running the commands, fixing my typing mistakes, collecting and checking pricing entries, setting up the API key, testing the live site and trying to reach users. I did not trust it with my API key, which I put only into Vercel. One time it was wrong: it told me to install a test tool version, vitest 3.2.4, and the install reported three security vulnerabilities, two of them critical. I sent a photo and asked whether that was right. It checked, admitted the version was a poor choice, and moved me to 4.1.12, after which npm reported zero vulnerabilities. I understand the code less well than if I had written it, and that is what I need to work on next.

## 5. Self-rating

- **Discipline: 8/10.** I saw the brief two days late, then committed on each of the remaining days.
- **Code quality: 8/10.** Tests and CI are in place, but the code was mostly written by AI.
- **Design sense: 7/10.** The page is clear and simple, with little visual design.
- **Problem-solving: 9/10.** I kept going through setup and command errors, usually with help.
- **Product thinking: 7/10.** I have documents and assumptions, but no conversation with a real user.
