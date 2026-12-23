# Components

The five components I made for the new Gmail setup. You can try them all in Storybook. Anything in `current/` is respond.io's existing design, rebuilt only as a backdrop, so it isn't part of this set.

## General rules
1. **Use tokens, never fixed values.** Colours, sizes and spacing come from `tokens/tokens.css`. `npm run check:tokens` fails if one is missing.
2. **One primary button per view.** Everything else is secondary or a link. An open Dialog counts as its own view.
3. **Put help on the step it's about.** Don't hide key steps in a video.
4. **Errors sit under their field** and say what to do next.
5. **Never say it's done before it is.** In a real product, tick a step only after it has been checked.
6. **Write for someone who isn't technical.** Explain words like "app password" the first time.
7. **New screens use only these five components.** Don't create new ones or add new styles to them. If something is missing, combine the ones here, or ask.
8. **Spacing around components** goes in your screen's own CSS file, with tokens: `--space-3` inside a group, `--space-6` between groups. Body text is `--font-size-md` (14px).

### Page layout
Every setup page looks the same, so people always know where they are. Copy it from the Gmail setup (`screens/improved-step/screens.css`):
- **First page:** Back, the channel's logo linked to respond.io, a large heading, one line of text, a large Connect button, then the video tutorial in a SetupCard.
- **Other pages:** Back, a heading, one line of text, the content, then one main button. The page heading sits above a SetupCard, never inside it.

### What to use when there's no component for it
| You need | Use |
|---|---|
| A choice between options | respond.io's own radio buttons. Don't build a new pattern for it |
| A success message | A SetupCard with `progress` at 3/3 and a new title, or a heading on its own page |
| A risky action | A Dialog. The safe way out is `primary` and comes first. The risky one is `secondary` |
| A number keypad on phones | Not supported yet. Ask for it |

Import from `components/`, for example `import { Button } from '../../components/Button.jsx'`. `tokens/base.css` must be loaded once per app. The names for `icon` and `Art` are the keys in `assets/art.json`.

---

## Button
**Use it for** an action, or a link inside a sentence.
**Don't use it for** ticking a step (use StepItem).

| Prop | Values | Default |
|---|---|---|
| `variant` | `primary`, `secondary`, `link`, `text`, `icon`, `outline-icon` | `primary` |
| `size` | `sm`, `md`, `lg` | `sm` |
| `icon`, `iconAfter` | an icon name | |
| `label` | the name for screen readers. Required when there is only an icon | |
| `loading`, `disabled`, `block`, `strong` | true or false. `block` is full width, `strong` is slightly bolder | `false` |
| `type` | `button`, `submit` | `button` |
| `href`, `newTab` | turns it into a link | |
| `copyText` | copies this text and shows "Copied" | |
| `onClick` | function | |

**Size:** `sm` in forms and lists, `md` for the main action on a page, `lg` only for a big first step.

**States:** default, hover, focus, pressed, loading, disabled, copied.

```jsx
<Button size="md" onClick={next}>Go to Inbox</Button>
<Button variant="link" href="https://example.com" newTab iconAfter="external">App passwords</Button>
```

## TextField
**Use it for** one line of text, a password, or a value to copy.
**Don't use it for** long text or choosing between options.

| Prop | Values | Default |
|---|---|---|
| `label` | text, always required | |
| `hideLabel` | hides the label but keeps it for screen readers | `false` |
| `value`, `onChange` | text, and a function that gets the new text | |
| `type` | `text`, `password` (adds a show/hide button) | `text` |
| `masked` | dots without a show/hide button | `false` |
| `placeholder` | an example, never the only instruction | |
| `info` | a short explanation in a tooltip | |
| `error` | what went wrong and what to do | |
| `rules` | a list of `{ label, met }` | |
| `aside` | a short link line under the field, small and on the right. Put instructions above the field instead | |
| `copyable`, `readOnly`, `disabled` | true or false | `false` |

**States:** empty, filled, focus, tooltip open, rules, error (red border, small grey text under the field), read-only, disabled.

```jsx
<TextField label="App Password" type="password" placeholder="16-letter code from Google"
  info="Use the 16-letter code from Google, not your Gmail password."
  value={code} onChange={setCode} error={error} />
```

## StepItem
**Use it for** one step in a list. It has three kinds: a checkbox step, a numbered step, and a video chapter.
**Don't use it for** a single checkbox in a form, or steps that can be done in any order.

| Prop | Values | Default |
|---|---|---|
| `title` | text | |
| `status` | `todo`, `locked`, `checking`, `done` (checkbox step only) | `todo` |
| `onCheck` | makes the box clickable. Gets `true` to tick and `false` to untick. You then change `status` | |
| `number` | makes it a numbered step | |
| `time`, `current`, `onSelect` | with `number`, makes it a video chapter | |
| `children` | the help for this step. Hidden when locked or done | |

**States:** to do, hover, locked, checking, done, chapter selected.
**Always** place it inside an `<ol>`, and put the `<ol>` directly inside SetupCard or Dialog. Otherwise the gap between steps disappears.

**When the system checks the step**, leave out `onCheck`, so nobody can tick it by hand. Put a Button or TextField in `children`, set `status` to `checking`, then `done`. Add `loading` to the button too, so it can't be clicked twice. When a step finishes, move the keyboard focus to the next one.

```jsx
<ol>
  <StepItem title="Add the address in Gmail" status={done ? 'done' : 'todo'} onCheck={setDone}>
    Copy the address above, then click "Add a forwarding address".
  </StepItem>
</ol>
```

## SetupCard
**Use it for** one setup task: a checklist with its progress, or a tutorial video with chapters.
**Don't use it for** channels, contacts, messages or other general cards. respond.io already has its own cards for those. For a pop-up, use Dialog.

| Prop | Values |
|---|---|
| `title` | text |
| `description` | one short line |
| `progress` | `{ done, total }`. Shows "(1/3)" and a round tick that turns blue when complete |
| `meta` | small text on the right, such as "3 mins" |
| `media` | a picture or video. It sits beside the content, or above it on a phone |
| `children` | the content |

**States:** default, in progress, completed, with media.

```jsx
<SetupCard title="Finish setting up forwarding" progress={{ done: 1, total: 3 }}>
  <ol>…StepItems…</ol>
</SetupCard>
```

## Dialog
**Use it for** a short side task that shouldn't lose the user's place, such as creating an app password.
**Don't use it for** errors, success messages or a whole flow. Never open one on top of another.

| Prop | Values |
|---|---|
| `title` | text |
| `description` | one short line |
| `onClose` | runs when the user clicks X or presses Esc. Required |
| `className` | only for respond.io's current welcome pop-up. Don't use it for new screens |
| `children` | the content |

**States:** open. To close it, stop rendering it. Focus goes back to the button that opened it.

```jsx
{open && (
  <Dialog title="Create a Google app password" onClose={() => setOpen(false)}>
    <ol>…StepItems…</ol>
  </Dialog>
)}
```
