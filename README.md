# claude-lavender

A minimalist lavender theme for Claude Code in the Claude desktop app.

![Day on the left, night on the right](preview.png)

- **Day (7:00 to 15:00):** soft lavender with sparse sprigs, dark violet text.
- **Night (from 15:00):** the same sprigs on a dim violet background, so it doesn't glare in the evening.

It switches by your local clock, not by the system's light or dark mode, and checks every five minutes. Suggested prompts stay clearly lighter than the text you type.

## Install

In the desktop app, click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `Gorsera/claude-lavender`, then **Add plugin**.

At the prompt of a terminal session:

```
/plugin install lavender --marketplace Gorsera/claude-lavender
```

From a shell:

```
claude plugin install lavender --marketplace Gorsera/claude-lavender
```

Start a new session to see it. The terminal itself doesn't draw themes.

To change the hours, edit `NIGHT_FROM` and `DAY_FROM` in `hooks/look.ts`.

## Turn it off

```
claude plugin disable lavender@lavender
```
