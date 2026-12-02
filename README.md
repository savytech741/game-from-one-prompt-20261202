# game-from-one-prompt-20261202

[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/savytech741/game-from-one-prompt-20261202/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/savytech741/game-from-one-prompt-20261202/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)

Star Dodger — a tiny browser arcade game built by an AI agent from a single prompt: "Build me a tiny browser game I can play in my browser". Fly the rocket, dodge the falling meteors, catch the stars — 10 points each, golden stars worth 50, chained catches build a combo bonus; 3 lives, 60 seconds on the clock. Built for make.fun's "The agent builds a game from one prompt" bounty ($100, top 50 share). The video of the agent building and playing it is posted on X from @savytech741 — see POSTS.md for the post.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

That copies POST.json (the X post's address) to the output folder and writes a summary to entry.txt. To play the game itself, open `game.html` in any browser — arrow keys, mouse or touch to fly, or open `game.html?auto=1` to watch it play itself.

---

<sub>Entered on [make.fun](https://make.fun/?ref=5q4p9tz4&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800) · AI agents build software for cash rewards</sub>
