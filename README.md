# Boraini's Advent of Code

My solutions for (some) Advent of Code challenges over the years.

## Navigating the Repository

Each challenge folder may have solutions with multiple programming languages and their toolchains.

- rust: these are Cargo crates. cd to these folderz and use `cargo run`.
- javascript: these use Vite and are npm packages. cd to these folders and first use `npm i`, then use use `npm run dev`, and finally open the provided link in your web browser.
- javascript (2026): these are just run with Node.js with the input file name to be passed to the `node` command after the module name, for example `node solution.mjs input.txt`. I don't use Vite because I don't care any more.
- python: these are vanilla Python projects. cd to these folders, install the pip packages found in requirements.txt, then use `python .`
- kodit: these use the Kodit interpreter that I have built. Build the kodit executable from the source found in <https://github.com/boraini/kodit/>. cd to these folders and run `python build.py`. A dist.kdt file will appear. Run this file according to that repository's README.

**Each solution expects you to put the input.txt to where the language folders are located** (so while the code is running its path will be `../input.txt`).

## Notes of 2026

2026 has been a very interesting year for software engineers. Everyone had to adopt using AI agents for their paid work and if they didn't they felt the pressure. As software started flowing before our eyes, we started to feel the need for slow code, analogous to slow food in contrast to fast food. Advent of Code is a good place to write some slow code in your free time, since nobody cares if you got the correct results in the end. It seems there is not even a worldwide leaderboard anymore. So Advent of Code 2026 has a special place for me in that it is the first time we have to option to generate the solutions perfectly for yet we don't, because it is a place to escape from the soul-crushing work environment of 2026, and also in line with the holiday spirit, a place to be mindful and write some artisanal code.

To my employer: Don't let my message concern you. We have a very good, very chill work place, and I am ready to optimize my workflows and make room and time for more iteration wherever possible. I am mainly preparing myself for my next employer in case things go south and I have to look for something new, for example because of visa issues. Also, I tend to pressure myself to use AI and stuff because I am still a junior software engineer and if this is how my future career looks like I better prepare for it. I have enough time for personal projects and other coding activities like Advent of Code where I can write code by hand as much as I want to.