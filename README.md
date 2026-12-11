# GPT-6.3 small business prompts

Prompts a small business can paste into GPT-6.3 Astra for marketing videos and posts: a 30-second video script, a script from a
photo, post copy for each app and a month of video topics, for thirteen kinds of local business. Each one names who is watching,
the one thing you want them to do and what your trade should leave out, and ends with a check the model runs before it answers.

They work in any chat model. Nothing in them needs GPT-6.3 Astra, but they follow OpenAI's own prompting advice for it.

## What GPT-6.3 Astra is, in OpenAI's words

OpenAI released GPT-6.3 Astra on December 11, 2026 ([changelog](https://developers.openai.com/api/docs/changelog)). Its
[model page](https://developers.openai.com/api/docs/models/gpt-6.3-astra) says:

> GPT-6.3 Astra is a reasoning model for complex coding, visual design, and research. It can follow your project's conventions,
> check its work, and try a different approach when a check fails.

| What | OpenAI's model page |
|---|---|
| Reads | Text, images and audio |
| Writes | Text |
| Knowledge cutoff | May 18, 2026 |
| Model ID in the API | `gpt-6.3-astra` |

OpenAI's [Using GPT-6.3](https://developers.openai.com/api/docs/guides/latest-model) guide lists three things new with it:
persistent reasoning (more time on one hard task), audio understanding (no transcript needed first) and video understanding (it
can read video files). All of the above was read on OpenAI's pages on December 11, 2026.

## What it does not make

A video, a voice-over or music. Its model page lists text as its only output and marks the Videos and Speech generation endpoints
as not supported. In OpenAI's Responses API it can call an image generation tool, so a still picture is possible there as a
separate step. So these prompts ask for words: scripts, captions, post copy and topics.

## How each prompt is built

OpenAI's prompting advice for GPT-6.3 says to include "the intended audience and purpose with the request" when the model writes
for others, and to "define how to verify the result" for work it does on its own. Every prompt here does both, in five parts:

1. Your business, what you do and the area you serve.
2. Who will watch, and the one thing you want them to do next.
3. The topic, as a question a customer asks you.
4. The length in words and what your trade should leave out. 30 seconds is 75 to 98 words and 15 seconds 37 to 49, read aloud in
   English at 150 to 196 words a minute.
5. A check before it answers: count the words, and list every claim you should verify.

## The prompts

| Trade | Prompts | Video ideas |
|---|---|---|
| Hair salons | [prompts](prompts/hair-salons.md) | [video ideas](https://viewgum.com/for/hair-salons) |
| Painting companies | [prompts](prompts/painters.md) | [video ideas](https://viewgum.com/for/painters) |
| Restaurants | [prompts](prompts/restaurants.md) | [video ideas](https://viewgum.com/for/restaurants) |
| Coffee shops | [prompts](prompts/cafes.md) | [video ideas](https://viewgum.com/for/cafes) |
| Dental offices | [prompts](prompts/dentists.md) | [video ideas](https://viewgum.com/for/dentists) |
| Real estate agents | [prompts](prompts/realtors.md) | [video ideas](https://viewgum.com/for/realtors) |
| Plumbers | [prompts](prompts/plumbers.md) | [video ideas](https://viewgum.com/for/plumbers) |
| HVAC companies | [prompts](prompts/hvac.md) | [video ideas](https://viewgum.com/for/hvac) |
| Roofers | [prompts](prompts/roofers.md) | [video ideas](https://viewgum.com/for/roofers) |
| Landscapers | [prompts](prompts/landscapers.md) | [video ideas](https://viewgum.com/for/landscapers) |
| Auto repair shops | [prompts](prompts/auto-repair.md) | [video ideas](https://viewgum.com/for/auto-repair) |
| Commercial cleaners | [prompts](prompts/commercial-cleaning.md) | [video ideas](https://viewgum.com/for/commercial-cleaning) |
| Accountants | [prompts](prompts/accountants.md) | [video ideas](https://viewgum.com/for/accountants) |

Your trade isn't here? Take the nearest one and change who is watching and what to leave out. All prompts as data:
[data/prompts.json](data/prompts.json), built from [data/trades.json](data/trades.json).

## Before you post

- Its knowledge stops at May 18, 2026. Put anything newer, such as this season's prices or hours, in the prompt.
- Read every claim, price and date. The leave-out lines are a start, not legal advice: check your trade's advertising rules where
  you post.
- Check the length and the claim words with the script checker in
  [viewgum/small-business-video-scripts](https://github.com/viewgum/small-business-video-scripts), which also has a fill-in
  30-second script for twelve of these trades.

## Build and test

Edit `data/trades.json`, then `node scripts/build.mjs` and `npm test` (Node 18 or newer, no dependencies).

## License

[CC BY 4.0](LICENSE). Credit "ViewGum" with a link to this repository.

GPT-6.3 Astra writes the words; the video is a separate job. ViewGum turns a script into a finished vertical short with a voice,
pictures, captions and music, priced before it starts, and anyone can pick GPT-6.3 Astra there by the Make button: https://viewgum.com/models/openai/gpt-6-3-astra
