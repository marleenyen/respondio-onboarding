# Prompts

## Task 2: build the Gmail setup from my designs

```text
Help me build a working prototype of my redesign for respond.io's "Connect Gmail" setup. The design is finished. Build it to look the same as my SVGs.

STEP 1: LOOK AT THESE FIRST
1. Screenshots/ has real screenshots from my test recording. They show what went wrong.
2. Current/ has SVGs of respond.io's screens today, before my redesign (01 to 12). Use them to understand the product's style and to see what I changed. Their layers have names and their text is real text, so they also help you read the icons, fonts and sizes. Don't build these.
3. 0.svg to 11.svg in this folder are MY NEW DESIGN (1512 x 862). This is what you build. Open and look at every one before you write code. Take the exact colours, sizes, spacing, corner radius, icons and wording from them. Don't guess. If Current/ and my design differ, my design wins.

Then tell me your plan in a few lines: the screens, the components and anything unclear. Wait for my OK before you build.

WHO IT'S FOR
Olivia, a clinic owner who isn't technical. She wants to connect Gmail and send her first reply. When I tested it as her, it took 1 hour 44 minutes.

USER STORIES
| My new SVG | Current SVG | Problem today | As Olivia, I want... | Done when |
|---|---|---|---|---|
| 0 | 01, 02 | The password error is vague and sits far from the field | to see what's wrong next to the password | The message is under the field and says what to avoid |
| 1 | 05 | The video looks like an optional extra, but it has key steps | to see the tutorial before I start | The video is on the page, with chapters and times |
| 2-3 | 06, 07 | "App password" is jargon | to know what an app password is | An info icon opens a tooltip: "Use the 16-letter code from Google, not your Gmail password." |
| 4-6 | none, this is new | I have to find the right Google page alone | to be guided through making one | "Create one in Google" opens the guide. It has the Google link, the name "respondio" to copy, and a field for the code. "Use this Password" fills in the form |
| 7-10 | 09 | One checkbox says forwarding is done, but nothing arrives | to know every step I need to do | There are 3 steps, each with its own help and link. The next step unlocks after the last one. "Complete" works only at 3/3 |
| 11 | 10 | "Messages Module" and "Inbox module" are the same place | to see one name | It says "Inbox" everywhere |

WHAT TO BUILD
1. Tokens in tokens/: colour, type and spacing values, taken from my SVGs.
2. 3 to 5 reusable components in components/. They use tokens, never fixed values. Suggest which ones in your plan.
3. Storybook in stories/: one entry per component, with its states (default, hover, disabled, loading, completed, error, where they apply).
4. The clickable prototype in screens/improved-step/, made only from those components. It goes from screen 0 to 11 in order.
Use React and Vite. Put everything in a new folder called respondio-onboarding.

RESPONSIVE
- At 1512px wide it matches my SVGs.
- It also works on tablet (768px) and phone (375px), with no sideways scrolling. I only designed desktop, so adapt the layout for small screens and keep the same style.

RULES
- Don't redesign, reword, add or remove anything in my design. If you think something should change, tell me and let me decide.
- In 8.svg and 9.svg the counter says 0/3. That's my mistake. It should count 1/3, then 2/3.
- My designs don't show an error for a wrong app password. Add one in the same style: say what's wrong and let her try again. Show it to me first.
- Google and respond.io are simulated. Never ask for or send a real password. Use yourname@gmail.com as the example.
- Don't reuse the QR code in 11.svg. Draw a placeholder of the same size.
- It works with a keyboard, and the text is easy to read.

WHEN YOU'RE DONE
Compare each screen with its SVG, side by side, at 1512px. Fix the differences. Then check it at 768px and 375px. Show me the screenshots, and list anything that still doesn't match.
```

## Task 3: second screen

Given to a new Claude Code chat that had seen none of this work. It also got a short note saying where the folders are and that this tests the guide.

```text
Build a second onboarding screen for this project: connecting a WhatsApp number.

Read docs/components.md first and follow it exactly. It is your only source for how to use the components, because this tests whether the guide is enough on its own. You may look at the Storybook stories in stories/. Don't open screens/improved-step/ or README.md.

Who it's for: Olivia, a clinic owner who isn't technical. She wants to answer her WhatsApp patients from respond.io.

The problem today: if she picks the number she already uses on WhatsApp, the screen tells her to delete that account and lose her chats. The safer choice, a new number that isn't on WhatsApp yet, isn't explained.

What the screen should do:
1. Ask which number she wants to connect: "A new number" or "A number I already use on WhatsApp".
2. If she picks the number she already uses, explain in a Dialog, before anything happens, that its WhatsApp account must be deleted first and its chats will be lost. Offer the safe way out: "Use a new number instead".
3. Let her enter the phone number in a TextField. If it isn't valid, show an error under the field that says what to do.
4. Show a Card with progress and three StepItems, one open at a time: "Send a code to your number", "Enter the code", "Receive a test message". Here the system does the checking, so she can't tick them herself. Each step has its own button or field, shows "checking" for about 1 second, then "done".
5. Show "WhatsApp is connected" only after all three steps are done.

Rules:
- Use only the five components in components/: Button, TextField, StepItem, Card and Dialog. Don't change them or add new ones.
- Put your files in screens/second-screen/: index.jsx with a default export, and one CSS file for layout only (spacing and alignment), using tokens. Don't edit any other file. The app opens it at http://localhost:5173/#second.
- For the page around it, wrap the screen in respond.io's current frame, exactly like this:
  import { AppFrame } from '../../current/AppFrame.jsx';
  <AppFrame name="WhatsApp" logo="logo-whatsapp" title="Connect WhatsApp" description="Connect WhatsApp to answer your customers from respond.io.">...</AppFrame>
- Body text is 14px (--font-size-md). Use plain words, and explain any technical one.
- Nothing is really sent. Use a made-up phone number and code, and say on the screen which code works.
- It must work on desktop (1280px) and phone (375px), and with a keyboard.
- If the guide is unclear or something is missing, make the simplest choice with what exists, and list it for me at the end.

When you're done, run npm run check:tokens and npm run build in respondio-onboarding/. Then tell me what you built, and what was unclear or missing in the guide.
```

_Card was renamed **SetupCard** after this run, because respond.io already has its own cards._

### Follow-up prompts

I sent these after seeing the result (spelling tidied):

> Wrong, it should be like this screen. _(with a screenshot of my Gmail "Connect" page)_

> I don't like this. Why make it different from what they had? I already said it's minor: they only need one line added to make it clear, on the next step, not this one. And they asked for one new screen with my components, not a new flow.

### What I had to correct

The first version worked and used only the five components, but it wasn't the right screen.

| Problem | Fix |
|---|---|
| **It was a whole new flow, not one screen.** My prompt asked for too much: a choice, a warning, a form and three steps | Cut down to one screen |
| **It redesigned something small.** The WhatsApp warning (Issue 5) only needs one extra line, but the AI built a new page for choosing a number | Removed. Issue 5 stays a one-line suggestion in the README |
| **It didn't look like my Gmail setup.** The logos, the large Connect button and the video tutorial were missing | Same layout as my Gmail page now. I added a "Page layout" section to the guide |
| The steps touched each other, with no gap, because the list was wrapped in an extra box | Added the rule to the guide: the list goes directly inside the card |
| Closing a pop-up didn't put the keyboard back on the button that opened it | Fixed in the Dialog component, so every screen gets it |

### What the test showed about the guide

The AI listed 13 things that were missing or unclear. The guide now covers these:
- What to use for a choice, a success message or a risky action
- How to build a step that the system checks, instead of the user
- Which button comes first in a pop-up, and when to use each button size
- What a setup page looks like, from the first page to the last
- Spacing between components, and what `aside` and errors look like

**Not solved yet:** TextField can't open the number keypad on a phone. That would be the first change to add.
