# Posting the video on X

Mage posts this from his own account **@savytech741** (public), from his phone.
Attach the video file `video/star-dodger-x.mp4` (1080x1920, 25.0s) — or the
lighter `video/star-dodger-x-light.mp4` (720x1280, 0.37 MB) if the phone
struggles with the full-size file. Post it as a **native video** (not a GIF,
not a link), before the deadline **2026-12-03 08:00 UTC / 09:00 WAT**, and keep
the post and the account public until the results are out (2026-12-17).

## Draft post — copy verbatim (replace the play-code line first)

```
My AI agent built Star Dodger from one prompt. Dodge meteors, catch stars.
Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800
makefun-gem-gibbon-pony
Build yours on make.fun.
```

Character count: 246 with the placeholder play code (a real play code is a few
characters longer — still well under 280; X also counts the link as 23 chars).

## Before posting — the play code

The third line MUST be one of Mage's four play codes for this bounty
(`makefun-` + three words). Get one from
`GET https://make.fun/api/competitions/post-x-the-agent-builds-a-game-from-20261202-0800/play-code`
(signed in as @steady-ibis-44) and paste it in place of `makefun-gem-gibbon-pony`.
Without a valid play code the entry is refused. The link to the bounty page
and the @makefunai tag are already in the draft.

## After posting

Send the post's URL back (Share → Copy link), e.g.
`https://x.com/savytech741/status/<id>`. It goes into `POST.json` at the repo
root as `{"url": "https://x.com/savytech741/status/<id>"}` — only then can the
entry be submitted.

## The video

25 seconds, vertical 1080x1920: the prompt being typed, the agent working
(code lines + auto-play test passing with score 70), real gameplay of Star
Dodger (auto-play, score climbing to 25+ with a combo), the call to build on
make.fun, and make.fun's referral end card with Mage's referral code
`5q4p9tz4` typed into the field. The game itself is `game.html` in this repo
— open it in any browser, or `game.html?auto=1` to watch it play itself.
