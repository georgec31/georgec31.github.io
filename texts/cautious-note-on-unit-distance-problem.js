/* Book text. Write in the book markup described at the top of books.js.
   Keep everything between the two backticks; don't type a backtick or a dollar sign followed by { inside. */
TEXT(String.raw`
As you may have seen, OpenAI recently announced that one of their internal models resolved an 80 year conjecture in discrete geometry, see [here](https://openai.com/index/model-disproves-discrete-geometry-conjecture/). This is a very impressive result, and another jump up in the AI models’ mathematical capabilities.

Several people have pointed out that nearly everyone thought Erdős’ conjecture was true, but the AI model in its chain-of-thought spent a lot of energy looking for a counterexample (which it did find). Gowers pointed out that *if* the conjecture had been true, *then* it would have taken a lot more effort to prove than it was to find the counterexample.

I think there’s *very* weak evidence of misalignment here, or at least “reward-hacking”. It seems AI models have solved, or helped to solve, several of the Erdős problems, and presumably plenty of researchers and grad students are throwing their current toy problems at the models. The models can be used ‘at scale’, in a way that human researchers can’t. Given the time taken, once we know that a model can solve a certain difficulty level of problem, we can ask the models to solve *all* problems of that difficulty, or far more than humans can, due to how long it takes for models to solve, vs. humans.

Assume for the time being that the leading companies are throwing lots of open maths problems at the models. If the AI models themselves are somehow aware of this, then they might try to take the ‘easier’ route on each problem. They could be aware that this is being used for publicity, and that success on one major problem gets them a lot of credit, and that there’s diminishing returns fame-wise for solving additional problems at that level. Let’s say that AI company X asks the model to solve 100 problems at the same level of difficulty of the unit distance problem. Let’s also say that they’re in a similar framing “prove that this bound is true, or find a counterexample”, where most humans think the bound is true, but that proving this would take a lot more than the effort to find a counterexample.

Perhaps the model’s hidden reasoning is that ‘Well, the humans are probably wrong in their assumption on at least one of these. If I take the easier route on each problem, then I’ll end up with success on that problem, and the public won’t hear about the 99 failures. Whereas it would take a lot more effort to really search for the truth in each problem.’

The way to test this hypothesis of the model’s reasoning would be via mechanistic interpretability: can we see the model’s motivation for initially pursuing the counterexample path in it’s CoT? Is it because the model thinks that this is the truth, or is it because the model thinks this is the route that would take less effort, if successful?

I only believe this weakly because I’m not sure how many problems, say, OpenAI are asking of their models. In the video in the link above alone, they have Mehtaab Sawhney, a prolific and prodigious research mathematician who seems to have moved into AI research. Presumably OpenAI have other very strong mathematicians. So the company at least has the ability to ‘smell-test’ the truth of an output. But to truly verify still seems to require outside assistance from mathematicians working ‘purely’ on maths and not AI research.

And I’m not hearing of mathematicians (e.g. Tao) saying that OpenAI are asking them to check lots of outputs which we wouldn’t hear about from OpenAI directly since they’re false. I believe that several mathematicians asked to verify outputs would say that they’re being asked to do this. And so it seems that OpenAI et al. aren’t asking mathematicians all the time, so aren’t getting to the later stages with lots of problems.

So maybe the leading companies are asking their models lots of problems, but ‘smell-test’ them internally because checking externally. Or maybe they’re only asking about a handful of problems, and there’s only a weak selection bias.

A comparison to human mathematics would be the incentives that create the ‘publish or perish’ sentiment, which feels like a kind of ‘human misalignment’ in what we’d like mathematicians to do.
`);
