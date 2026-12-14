/* Book text. Write in the book markup described at the top of books.js.
   Keep everything between the two backticks; don't type a backtick or a dollar sign followed by { inside. */
TEXT(String.raw`
*tl;dr pause (+slow down). if we can solve alignment, then can (and maybe should?) unpause*

The default path of the AI models is that they get superhuman at everything. The increase in capabilities from the models has come from three main avenues: data, compute and algorithms.

Data: the labs\* have trained their models on more and more data, including more high-quality data. For example, on language models, a lot of earlier models’ training data was fan-fiction writing. Now, it’s far more of the internet.

- Human-generated data seems to be capping out (although there are companies paying people to generate high-quality data - such as mathematical proofs).
- One suggestion is to use AI-generated data. Some say that this would then ‘poison the supply’ and worsen the performances of the models, others say that it this isn’t a problem.
- My inclination is that even if we can’t increase the training data (human-generated or AI-generated) that much, then we’re still on track for massive capabilities improvements through the other two avenues - i.e. it isn’t a bottleneck (at least, not for superhuman intelligence).

Compute: the labs have been using more and more computing power to train their models.

- This is set to increase a handful more OOMs\* over the rest of the decade, as the labs have agreements with data centres and chip providers.
- In the US it sounds like the binding constraint is power, which I think we’ll hit by 2030. This is less of a concern in China - but at the moment, they’re behind on the algorithmic side, and on the individual chip performance (I believe the comparison is 2-3 nanometres for world’s best, which the US gets, against 7 nanometres which China uses)
- Given this, we will see the AI models getting smarter through this avenue for the next few years. More improvements will come from here than from data, but less than the algorithms.

Algorithms: smart people at the labs have computer software improvements that make the models smarter on the same amount of physical computing power.

- Although these improvements are becoming harder to find, the word coming from the labs is that there’s still a good amount of low-hanging fruit, so this is set to continue.
- Additionally, now that the models are superhuman at mathematics (in many senses), and at least human level at coding, they’re getting close to (super)human at the whole process of algorithmic AI research. This speeds up the current rate - we don’t know by how much.
- I have a strong suspicion that this could be the avenue giving the most improvements in the models - I doubt human research on AI models so far is anywhere close to the physical and theoretical limit of the universe in intelligence.
  - There are aspects of maths and theoretical computer science where we’re “at the limit” - for example, we know that the general quintic is not solvable. But there are plenty of aspects where we are so far off. For example, for diagonal Ramsey numbers, we have $\sqrt{2}^k\le R(k,k)\le(4-\varepsilon)^k$ - this is such a massive gap!

These three avenues reliably lead to improvements in the technical performance of the AI models in the task of next-token prediction. Improvements in next-token prediction, so far, has meant qualitative improvements in the models’ performances - I suspect that this will continue.

Given the current level (which is better than most or all humans at maths, coding, translation, persuasion) and that we’re due improvements, we can expect to see vastly superhuman in all of these domains and more.

By ‘the default path’, I mean AI models will get superhuman at everything unless governments (mostly the US, and China) restrict them a lot, as harshly as nuclear power and weapons or more.

On this default path, the AI models are woefully misaligned, and this ends badly for humanity in some way. The models are misaligned in that the training process causes them to want\* things that are vastly different from what humans would want. We (by we, I mean, all of humanity) do not understand what they want, or how to shape this).

The labs have tried to align AI, and their approaches do not work. Anthropic has done the best work out there - which is nowhere near good enough - in this regard by working on “mechanistic interpretability” (mechinterp for short). This is research to understand the models better. We still only have a pretty poor understanding.

Mechinterp in and of itself doesn’t solve alignment. I’d compare it to the ‘basic’ maths generated in the 16th-19th centuries, which led to science, then to engineering, which got humanity to the moon. 

And still on this default path, the labs are not facing up to the hard problem of gradient descent / optimisation (i.e., how they train their AI models), and that we don’t fully understand what we want, or how to train for any specific thing that we could want.

A pause buys us time to work on alignment. I’m less pessimistic than Yudkowsky on solving this problem, but obviously have a lot of uncertainty about how difficult it is.

Additionally, a pause is *physically* viable, given the vast resources required to train the models - as AI2040 mentions, we can track the datacentres from the sky, a handful of players are making the chips for the datacentres, and an even smaller handful are making the machines that make the chips. All distributed around the world, meaning that no nation (yet) has a monopoly. (China maybe could do it, I’m not sure).

Over time, the same amount of computing power and information storage takes less and less physical space. Consider that the first computers took up a whole room and could likely only do arithmetic, whereas now the device that fits in your pocket has access to dictionaries, encyclopaedias, maps, a wallet, communication with anyone around the world, to name a few. These improvements have been happening for a few decades.

If these improvements continue, then the pause becomes less physically viable, as computing power could get to the point that you can train and store superhuman AI on a device the size of your phone - and not lots of physical data centres. However, I’m less pessimistic than Yudkowsky on this front as well. The improvements are getting harder to find, and so far require lots of resources. This front could be paused along the same lines as AI development itself

My personal belief is that *if* a solution to alignment exists (which I don’t think would be on the level of mathematical proof, but should be on the level of physical laws. For example, I’ve heard the phrase of “It’s technically possible for all the atoms in your body to simultaneously jump into the next room by quantum (this/that), but it’s vanishingly unlikely” - I’d look for this level of proof), *then* it must be a simple solution. Probably not as simple as the fundamental theorem of arithmetic, but not that much more complex.

Additionally, I think it’s more fruitful to work on alignment with sentient beings in general, rather than humans specifically. This seems more robust for a solution.

If alignment is solvable, then there’s the question of whether we unleash it. It can certainly offer humanity plenty - freedom from work, solving all diseases, solving aging, making travel even cheaper, quicker and easier, getting us to other planets, unleashing learning. However, it could then leave us listless - what will our purpose be? Do we want to live in the experience machine?

---

\*Labs - OpenAI and Anthropic. A few years ago, you would have certainly included Google DeepMind here. And, depending on how lenient I’m being with my definition, or the exact context, I should also include xAI, Meta AI, Mistral, the leading Chinese ones (Moonshot AI, DeepSeek, Alibaba (Qwen) and Z.AI (GLM))

These are not “laboratories” in the sense of an academic laboratory doing science to improve human understanding. They’re companies (although OpenAI started as a non-profit, and over its time has had a strange corporate structure) (and Anthropic is a public benefit corporation, which is a bit different to most US companies, I believe) trying to make money.

Their work involves research, but some pre-conceived thoughts on what a lab is would mislead you. The name just is a bit misleading, but it’s stuck a bit (and it’s a short word, which is helpful).

OOM\* - order of magnitude. That is, a multiple of 10. It’s more relevant to think in terms of how a quantity is multiplying, rather than adding.

The comparison would be COVID numbers. Suppose you’re a policymaker. If you’re told that the number of infections has gone from 10 last week to 100 this week in your country, the relevant fact is that it’s multiplied by 10 in one week, not that it’s increased by 90. Since then you should suspect that the week after, it would multiply by another 10 to 1000, not increase by another 90 to 190.

(This is simplifying the disease spreading model a bit)

The increases in computing power are not a ‘force of nature’ in the same way that a disease spreading is, but are human choices. However, the relevance comes from that this is the better way to understand how the computing power has been growing, and how it affects how capable the models are.

Again, simplifying things a bit - but to get, say, an improvement in a model’s score on an IQ test by 10 points, you should look for a 10x multiplication in the computing power of the model - not some fixed increase in computing power.

Want\* - there are discussions on the internal sensations of AI models (e.g. whether there are any sensations at all). This is a philosophical problem for which I know no satisfactory answer.

However, it’s best to understand the models as if they want things, as this helps understand them. I don’t “truly” know the internal state of other people, but I can infer it with pretty high confidence. I could see someone yawning at 9am, necking coffee, and saying “I didn’t get much sleep last night” but I don’t truly *know* that they’re tired - but of course I think of them as if they are.
`);
