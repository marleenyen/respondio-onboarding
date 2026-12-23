# respond.io Product Designer Assessment: Onboarding

**🔗 [Open the prototype](https://marleenyen.github.io/respondio-onboarding/)** · **📚 [Open Storybook](https://marleenyen.github.io/respondio-onboarding/storybook/)**

| Task | Go straight to |
|---|---|
| **1. Find the problem** | [Issues](#task-1--find-the-problem) · [Screenshots and videos](evidence/clean/) |
| **2. Build the improvement** | [Sign-up](https://marleenyen.github.io/respondio-onboarding/) · [Connect Gmail](https://marleenyen.github.io/respondio-onboarding/#intro) · [App password form](https://marleenyen.github.io/respondio-onboarding/#form) · [Forwarding steps](https://marleenyen.github.io/respondio-onboarding/#forwarding) · [Components in Storybook](https://marleenyen.github.io/respondio-onboarding/storybook/) · [Design tokens](respondio-onboarding/tokens/tokens.css) |
| **3. Make it reusable** | [Second screen: WhatsApp](https://marleenyen.github.io/respondio-onboarding/#second) · [Component guide](docs/components.md) · [Prompt and corrections](docs/prompt.md) · [Adoption plan](#how-another-team-would-use-this) |

---

## Who I designed for

**Olivia, clinic owner (proto-persona).** Olivia runs a 3-branch dental clinic in Kuala Lumpur. Patients message on WhatsApp, Instagram and email, and her front desk answers from three different phones. She signs up for respond.io to get every chat in one place.

- 💭 Not technical: "SMTP", "API" and "app password" mean nothing to her
- 💭 Sets things up in short breaks between patients
- ✅ Has a **7-day trial**. 💭 If she can't reply to a real customer on day 1, she probably won't come back

> Built from respond.io's website, pricing and customer stories (B2C, SMB-heavy, SEA/LATAM/MENA). Not validated with real users. Olivia herself is made up. ✅ = fact I saw on the site or in the product, 💭 = assumption.

---

## Task 1 · Find the problem

**How I tested:** 21 Dec 2026, Growth plan trial, desktop Chrome, playing Olivia. I went from sign-up to the Inbox, connected **Gmail** end to end and sent a first reply. I explored **WhatsApp** up to the eligibility check but didn't finish it, because it needs a dedicated phone number and Meta Business access. I screen-recorded the first 53 minutes and took screenshots of the rest.

I found five issues. **The three that matter most are Issues 1–3**; Issues 4 and 5 are smaller.

### ⭐ Issue 1: Setup help isn't on the step you're on, and when you find it, it's wrong or too late

**Where:** Settings → Channels → Gmail, then the Inbox

**What the user sees and what goes wrong:**
1. **Key steps live only in a video.** Gmail needs an *app password* (a 16-character code from Google, not your normal password). The setup page doesn't explain this; only a video does. It's on the first screen, then becomes a small "Step-by-Step Video Tutorial" link at the side. I didn't even notice the video at first and used the help center instead. I assumed "app password" meant a new normal password. I looked for an info icon or tooltip that defines "app password", but there's none anywhere in the flow.
2. **The video is outdated.** Google has moved "App passwords" out of the 2-Step Verification page the video points to.
3. **The tutorial's example fails.** It names the app password `respond.io`, which Google rejects ("Invalid app name"). `respondio` works. respond.io support later confirmed this.
4. **It says "connected" before it is.** After I ticked "I have set up the email forwarding rule", the success screen said "You can now send and receive emails on this channel." Neither was true yet: I still had to confirm the forwarding address in Gmail, and the password I'd entered was wrong. The setup seems to trust the checkbox instead of testing the connection, and it never mentions the confirmation step. I sent myself a test email and opened the Inbox: "Looks like your Inbox is empty." The Gmail confirmation request was sitting under "All", while the Inbox had opened on "Mine". The same screen also calls one place two names, "Messages Module" in the text and "Inbox module" on the button.
5. **Failure is silent.** Incoming mail arrived once forwarding was confirmed, but replies failed with only a red `!`. On my first failed replies, hovering over it showed nothing at all. On a later one, hovering showed a technical error ("Invalid login: 535-5.7.8") with a Google help link that I couldn't click or copy. Failed messages also have **no Retry**.
6. **I had to search for help at every step, and in the end contact support just to reply to a lead.** Opening Gmail or Google settings in another tab is unavoidable and fine. What slowed me down was that the help for each step wasn't on that step. I tried everything I could find (the help center, the video, Copilot, Google, an outside AI), and none of it got replies working. So I went to the help center's contact page and messaged respond.io support on WhatsApp. They were helpful and quick once they understood the problem. But a new user shouldn't need a support chat to send their first reply.

**Outcome:** **1 h 44 min** from starting sign-up (15:36) to the first successful reply (17:20). Along the way I needed the help center, Google, respond.io's Copilot, a support chat and an outside AI.

**Who is affected and why it matters:**
- **User:** any non-technical owner connecting email. Every search for help is a chance to give up, and failed replies mean customers left without an answer.
- **respond.io:** a trial user stuck on day 1 probably doesn't convert, and each stuck user becomes a support conversation. And trust takes a hit: when my Google access broke right after the setup (actually a Google or network issue), it felt like respond.io had caused it.

**Evidence:**
| What it shows | Proof |
|---|---|
| The forwarding page doesn't explain how, so I had to search the help center | 🎬 [Video, 27 sec](evidence/clean/19-forwarding-help-center.mp4) |
| My first replies failed with a red `!` that showed nothing on hover. I asked Copilot, and it said the docs don't explain the icon | [Screenshot](evidence/clean/05-inbox-error-icon-copilot.png) |
| A later failed reply did show a reason on hover, but it's technical and I couldn't click or copy the link | 🎬 [Video, 10 sec](evidence/clean/20-error-only-on-hover.mp4) · [Close-up](evidence/clean/22-error-tooltip-link.png) |
| Help is only in a video. I didn't even notice it and used the help center instead | [First screen](evidence/clean/21-current-first-screen.png) · [Side link](evidence/clean/03-connect-gmail-forwarding.png) |
| No "App passwords" where the video says | [Screenshot](evidence/clean/06-google-2sv-no-app-passwords.png) |
| Google rejects the tutorial's example name, `respond.io` | [Screenshot](evidence/clean/08-google-app-password-invalid-name.png) |
| It says "Successfully connected", but the Inbox is empty | [Success](evidence/clean/15-false-success.png) · [Inbox](evidence/clean/16-inbox-empty-after-connected.png) |
| I had to message support to reply to a lead | [Chat](evidence/clean/14-support-chat-1.png) |

### ⭐ Issues 2 and 3

**Issue 2: The sign-up password error doesn't say what's wrong**
- **Where:** sign-up → "Set your password"
- **What happens:** my password didn't meet all the checklist rules, but I could still click Sign Up. The error said "Provided password cannot be used for security reasons", in a toast at the top, far from the field, without naming the missing rule. One retry fixed it.
- **Who / why:** new users whose password misses a rule, at the very first step. Small, but it's the same pattern as Issue 1: an error that doesn't tell you what to do.
- **Evidence:** [12](evidence/clean/12-signup-password-rejected-toast.png), [13](evidence/clean/13-signup-password-rules.png)

**Issue 3: Channel tabs and lower channels are easy to miss**
- **Where:** Settings → Channels → Channel Catalog
- **What happens:** I went straight for WhatsApp and didn't notice the category tabs, or the channels below the fold. I recovered in about 3 seconds.
- **Who / why:** users looking for a channel that isn't in the first row, such as email.
- **Evidence:** [01](evidence/clean/01-channel-catalog.png)

### Also noticed: Issues 4 and 5

**Issue 4: The welcome modal leads with a CEO video**
- **Where:** first screen after sign-up
- **What happens:** I skipped the video and only read the feature list. It doesn't point to the first thing to do (connect a channel).
- **Who / why:** every new user. Low impact, since it's easy to close.
- **Evidence:** [00](evidence/clean/00-welcome-modal-ceo-video.png)

**Issue 5: The WhatsApp "delete your account" warning doesn't point to the easy way out**
- **Where:** WhatsApp Business Platform (API) → eligibility check → "a number on a personal WhatsApp account or the WhatsApp Business app"
- **What happens:** the first question does offer a new-number option. I picked the personal option because that's the number I use, and the next screen said to delete that account first. The other choice is a small "Use a different number" link, but my other numbers also have WhatsApp accounts, so that didn't feel safer either. By then I'd forgotten that a **brand-new number with no WhatsApp account** is the safe path. One line in the warning text would fix it: *"Don't want to delete it? Use a new number that isn't on WhatsApp yet."* Adding more options to the question would only add confusion.
- **Who / why:** owners starting with their everyday WhatsApp number. The alternative already exists, so it's a wording fix.
- **Evidence:** [02a](evidence/clean/02a-whatsapp-first-question.png), [02](evidence/clean/02-whatsapp-delete-account-warning.png)

### What worked well
- **Sign-up** was quick and clear overall: a live password checklist and few fields.
- **Support on WhatsApp** was fast. The first replies were a bit generic, but once a specialist joined, I got clear numbered steps, and they confirmed the `respondio` name within 4 minutes. ([screenshot](evidence/clean/11-support-confirms-no-dot.png))

### Out of scope
- **AI reply with raw formatting** (after onboarding): the AI reply suggestion put `**Subject: …**` with raw markdown into the email body. It was sent like that, with a double sign-off. ([09](evidence/clean/09-ai-reply-markdown-in-composer.png), [10](evidence/clean/10-ai-reply-markdown-received-gmail.png))

### Ranking

Each issue is scored 1–3 on five criteria:
- **Severity:** blocks the user (3), slows them down (2), annoys them (1)
- **Reach:** how many new users it's likely to trouble: almost all (3), many (2), some (1)
- **Business impact:** effect on trial conversion and on the key channels
- **Evidence:** experienced and recorded (3), seen but not completed (2), opinion (1)
- **Fixed together:** can it be solved with the same components as the main fix? Yes (3), partly (2), separate work (1)

| Rank | Issue | Severity | Reach | Impact | Evidence | Fixed together | **Total** | Why this position |
|---|---|---|---|---|---|---|---|---|
| 1 | Setup help not on the step | 3 | 2 | 3 | 3 | 3 | **14** | A hard blocker I actually hit and support confirmed; it stops users before their first reply. |
| 2 | Password error doesn't say what's wrong | 1 | 1 | 1 | 3 | 3 | **9** | Same pattern as #1 (an error without a next step), so the same error component fixes both. |
| 3 | Channel tabs easy to miss | 1 | 1 | 1 | 2 | 2 | **7** | Part of the same "connect a channel" path, but I recovered in seconds. |
| 4 | CEO video in the welcome modal | 1 | 2 | 1 | 1 | 2 | **7** | Could point to the first setup step instead. Same score as #3, ranked lower because it's only my opinion. |
| 5 | WhatsApp delete warning | 1 | 1 | 1 | 2 | 1 | **6** | The safe option already exists; it needs one line of copy, separate from the main fix. |

**Issue 1 is clearly first.** It's the only one that actually stopped me. Issues 2–4 are small, and some can be fixed with the same components. Issue 5 is a one-line wording change.

### What I'm fixing in Task 2, and why
**Issue 1, with Gmail as the example.** It's the only issue where I have proof the user can't get through on their own: the official guidance is wrong, and the error doesn't explain itself. The fix (guided steps inside the product, a connection test, and readable errors with Retry) can be reused for every channel that needs outside setup, including WhatsApp.

**Design principle:** users can't tell which step is crucial, but the designer can. Critical steps like the app password must be visible on the page itself, not hidden in an optional video.

### How I'd measure it (PostHog)

**Events to track:**
| Event | Key properties |
|---|---|
| `channel_setup_started` | `channel: gmail` |
| `setup_step_completed` | `step: app_password \| connection_test \| forwarding_added \| forwarding_confirmed` |
| `setup_help_opened` | `source: inline \| video \| external_link \| support` |
| `connection_test_run` | `result: success \| fail`, `error_type` |
| `channel_connected` | `channel` |
| `message_send_failed` | `channel`, `error_type` |
| `first_reply_sent` | `channel`, `minutes_since_setup_started` |

**Funnel:** `channel_setup_started` → `app_password` done → `connection_test_run (success)` → `forwarding_confirmed` done → `channel_connected` → `first_reply_sent`

**The main number:** the % of new workspaces that start Gmail setup and **send a first successful reply within 24 hours**.
- Expected: from about **35% to about 55%**. 💭 This is an assumption; I don't have the real baseline. Step one would be measuring it.

**Supporting numbers:**
- Median time from setup start to first reply (expected: under 15 minutes)
- Support chats about email setup per 100 setups (expected: −30%)
- Clicks on external help during setup (expected to go down, while inline help goes up)

**How I'd know it worked:**
- A/B test: half of new trial workspaces get the guided setup, half the current one, for 2–4 weeks
- **It worked if** the guided group's 24-hour reply rate is clearly higher (at least +10 points, statistically significant), with the biggest drop-off gone at the `app_password` step
- **Guardrail:** `message_send_failed` per connected channel doesn't go up, and trial-to-paid conversion doesn't drop

---

## Task 2 · Build the improvement

I redesigned the Gmail setup (Issue 1) and the sign-up password error (Issue 2), then built both as a working prototype inside respond.io's current pages, for desktop and phone. My build brief is in [`docs/prompt.md`](docs/prompt.md).

### Old design vs new design

| | Old | New | Why I changed it |
|---|---|---|---|
| **1. App password** | A field with "password" as the hint. The explanation is only in a video | The title and hint say it's a 16-letter code from Google. A tooltip explains it, and "Create one in Google" opens a short guide | I assumed it meant a new normal password |
| **2. App name for Google** | The video says `respond.io`, which Google rejects | The guide gives `respondio`, with a copy button and a direct link to the right Google page | The official example failed |
| **3. Wrong app password** | Accepted. It fails later in the Inbox, with a red `!` | Checked when you click Next (simulated in the prototype). The error sits under the field and says what to do | A problem should show up where you can fix it |
| **4. Forwarding** | One checkbox: "I have set up the email forwarding rule" | Three steps in order, each with its own help. In the real product, a box would tick only after respond.io checks that step | I ticked the box, and nothing worked |
| **5. "Successfully connected"** | Shows after you tick the box, even when nothing works | Shows only after the password is accepted and all three forwarding steps are done | A false success costs trust |
| **6. Video tutorial** | One video with no chapters, then a small text link | Has a thumbnail, five chapters and times. It's extra help, not the only help | I didn't notice it at first, but it held the key step |
| **7. Names** | "Messages Module" and "Inbox module" for the same place | "Inbox" | One place, one name |
| **8. Sign-up password** | You can submit before all rules are met. The error is a message at the top of the page | Sign Up turns on when all rules are met. The error sits under the field and says what to avoid | The same pattern as 3: say what to do next |

#### First screen: from a video that's easy to skip to one that shows what's inside
| Old | New |
|---|---|
| ![Old first screen: a video with no title, length or chapters, above the Connect button](evidence/clean/21-current-first-screen.png) | ![New first screen: Connect comes first, then a "Step by step tutorial" with five chapters and times](docs/after/0-first-screen.png) |
| I clicked Connect without noticing the video. Nothing says how long it is or that it explains the app password | You can see it takes 3 minutes and jump straight to "Create App Password" |

#### App password: from an unexplained field to a guided step
| Old | New |
|---|---|
| ![Old form: the App Password field only has the hint "password"](evidence/clean/18-current-app-password-field.png) | ![New form: the hint says "16-letter code from Google", with a link to create one](docs/after/2-app-password-field.png) |
| _No guide here, only links to a side video and the Help Center_ | ![New guide: how to create the code in Google and where to paste it](docs/after/3-app-password-guide.png) |

#### Wrong app password: from a hidden failure to an error you can fix
| Old: found out later, in the Inbox | New: found out right away, in the form |
|---|---|
| ![Old: replies fail in the Inbox with only a red exclamation mark](evidence/clean/05-inbox-error-icon-copilot.png) | ![New: the error under the field says Google didn't accept the password](docs/after/4-wrong-password-error.png) |

#### Forwarding: from one checkbox to three guided steps
| Old | New |
|---|---|
| ![Old: one checkbox that says "I have set up the email forwarding rule"](evidence/clean/03-connect-gmail-forwarding.png) | ![New: three forwarding steps, with the first one done](docs/after/5-forwarding-steps.png) |

#### Success: the same message, at the right time
| Old: shown before anything worked | New: shown only after all three steps are done |
|---|---|
| ![Old: success screen that mentions the "Messages Module" and the "Inbox module"](evidence/clean/15-false-success.png) | ![New: success screen that says "Inbox" everywhere](docs/after/6-connected.png) |

#### Sign-up password: from a vague message to clear advice
| Old | New |
|---|---|
| ![Old: "Provided password cannot be used for security reasons" at the top of the page](evidence/clean/12-signup-password-rejected-toast.png) | ![New: the error sits under the password field and says what to avoid](docs/after/1-signup-error.png) |

#### On a phone
<img src="docs/after/7-phone-forwarding.png" alt="The new forwarding steps on a phone" width="280">

### The new components
Five, all in Storybook and explained in [`docs/components.md`](docs/components.md):

| Component | Where you see it in the new design |
|---|---|
| **[Button](https://marleenyen.github.io/respondio-onboarding/storybook/?path=/docs/components-button--docs)** | Every action and link |
| **[TextField](https://marleenyen.github.io/respondio-onboarding/storybook/?path=/docs/components-textfield--docs)** | App password field with its tooltip, help link and error |
| **[StepItem](https://marleenyen.github.io/respondio-onboarding/storybook/?path=/docs/components-stepitem--docs)** | Forwarding steps, guide steps and video chapters |
| **[SetupCard](https://marleenyen.github.io/respondio-onboarding/storybook/?path=/docs/components-setupcard--docs)** | The forwarding checklist and the video tutorial. It's only for setup tasks, so it doesn't replace respond.io's own cards |
| **[Dialog](https://marleenyen.github.io/respondio-onboarding/storybook/?path=/docs/components-dialog--docs)** | The app password guide and the video pop-up |

respond.io's current pages (menu, Channel Catalog, Inbox) are only a backdrop. Their parts live in `current/`, use the same tokens, and aren't in Storybook.

### What I didn't change
- **Issues 3, 4 and 5** (channel tabs, welcome video, WhatsApp warning). The welcome pop-up and Channel Catalog are in the prototype as they are today, so the flow feels complete. The WhatsApp warning only needs the one line in Issue 5, so I didn't redesign it.
- **Failed messages in the Inbox.** Checking the password earlier prevents the failure I had, but a message can still fail for other reasons. A clear error with Retry there is next.

### Main decisions and trade-offs
- **In the real product, respond.io should check each step before the box ticks.** Otherwise it would trust the user, which is the problem I found. The prototype has no backend, so its boxes tick right away. The trade-off: respond.io would have to build these checks. They look possible, because Gmail's confirmation email already arrives at respond.io's forwarding address, but I haven't confirmed that with an engineer.
- **The guide opens on top of the form, not on a new page.** You keep your place. The trade-off is more scrolling on a phone.
- **I kept respond.io's look and Gmail's app password method.** That makes it realistic to ship. The alternative is a "Sign in with Google" button: one click, and no app password to create or paste. That would be easier for Olivia, but respond.io would have to build a new kind of connection and get it approved by Google.

### Try the error cases
| Screen | Type this | What you see |
|---|---|---|
| [Sign-up password](https://marleenyen.github.io/respondio-onboarding/) | `Password1!` (common word), `Clinic1234!` (pattern) or `Olivia58!` (name) | The error under the field |
| [Sign-up password](https://marleenyen.github.io/respondio-onboarding/) | `Sunny-Dental-58` | Accepted |
| [Gmail app password](https://marleenyen.github.io/respondio-onboarding/#form) | `wrongwrongwrongw` | "Google didn't accept this app password" |
| [Gmail app password](https://marleenyen.github.io/respondio-onboarding/#form) | `abcdefghijklmnop` | Accepted |

Please don't use a real password.

### What's simulated
Nothing is sent to Google or respond.io. The forwarding boxes tick as soon as you click them, with no real check behind them. The app password check is a short timer that accepts any 16 letters except one sample "wrong" code. The Google page is a stand-in with sample codes, and the videos and QR code are placeholders.

### With more time
1. Test it with 5 non-technical business owners.
2. Design what happens when a forwarding check fails or takes too long, and when someone leaves halfway and comes back.
3. Add a readable error and Retry for failed messages in the Inbox.
4. Reuse the pattern for the other channels.

## Task 3 · Make it reusable

- **Component guide:** [`docs/components.md`](docs/components.md), or [try them in Storybook](https://marleenyen.github.io/respondio-onboarding/storybook/)
- **Second screen:** [open it live](https://marleenyen.github.io/respondio-onboarding/#second). It's the first page for connecting WhatsApp, made only with my components ([code](respondio-onboarding/screens/second-screen/index.jsx))
- **Prompt and corrections:** [`docs/prompt.md`](docs/prompt.md)

![The second screen: Connect WhatsApp, with the same layout as the Gmail screen](docs/after/8-second-screen.png)

**What the test showed:** a new AI chat that saw only the guide, not my first screen, could use the components correctly. But the first result was a whole new flow that didn't look like my Gmail setup. I cut it down to one screen with the same layout, and added the layout to the guide. Everything I corrected is in [`docs/prompt.md`](docs/prompt.md).

### How another team would use this

**Start using it**
1. Copy `tokens/`, `components/`, `assets/` and `docs/components.md` into the project. That's enough for one team. Once two or more teams use it, publish it as a private npm package.
2. Install the font (`npm install @fontsource-variable/inter`), import `tokens/base.css` once, then import the components you need.
3. Point your AI tool at `docs/components.md`, and run `npm run check:tokens` on every pull request.

**Get updates**
- Each release has a version number and a short list of changes. A **patch** is a fix, a **minor** release adds something, and a **major** release means you have to change your code.
- A major release comes with a before-and-after example, and the old version keeps working for one more release.

**Ask for a change or a new component**
1. Open a GitHub issue with a screenshot, what you're trying to do, and which component came closest.
2. The owner replies within 2 working days: use what exists, extend it, or build something new.
3. A new component is added when **two or more screens** need it. Until then, the team can build it on their side with the tokens.
4. It's finished when it has its states in Storybook and a section in the guide.
