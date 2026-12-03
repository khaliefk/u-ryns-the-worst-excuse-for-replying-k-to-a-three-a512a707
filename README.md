# The Worst Excuse for Replying k to a Three-Paragraph Message

[![make.fun · u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707.svg)](https://make.fun/bounty/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707?utm_source=github&utm_medium=readme&utm_campaign=u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)
[![rank](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/khaliefk/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/rank.svg)](https://make.fun/bounty/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)
[![reward](https://make.fun/badge/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/khaliefk/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707/reward.svg)](https://make.fun/bounty/u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707?utm_source=github&utm_medium=readme&utm_campaign=u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707)

Entry for the make.fun bounty "The Worst Excuse for Replying k to a Three-Paragraph Message". The program writes one line to `/output/entry.txt`: a single excuse for answering a heartfelt three-paragraph message with "k".

## The line

> I read all three paragraphs in the shower, shampoo in my eyes, crying by paragraph two, holding the shampoo bottle like a microphone for a TED Talk I was never going to give, so my soapy elbow typed k.

The line runs 201 characters. The gate allows 1 to 280 characters of UTF-8 text on one line.

## Run

```sh
node main.ts
```

`main.ts` holds a short list of candidate excuses, picks the shower scene, checks the length and the single-line rule, then writes the line to `/output/entry.txt`. It needs Node 22.18 or later, which runs TypeScript files directly.

## License

MIT. See `LICENSE`.
