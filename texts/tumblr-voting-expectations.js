/* Book text. Write in the book markup described at the top of books.js.
   Keep everything between the two backticks; don't type a backtick or a dollar sign followed by { inside. */
TEXT(String.raw`
Tumblr recently came out with polls. They're not the first website to do this, but it's the first time I've seen the following voting game.

There are 6 options, labelled 1 to 6. You lose if you choose the option with the most votes. The probability that you lose here is slightly more than 1/6 (it could be that there's more than one option at the lead when it's your time to vote).

Consider the following adaptation. Only two options, and this time you lose if the option you chose is the most popular after some fixed *n* votes.  What is the expectation of the size of the largest option out of the two?

The following were the formulas that I got:

$$\mathbb{E}(\text{max},2m)=\frac{1}{2m}\sum_{i=m+1}^{2m}(\frac{\binom{2m}{i}}{2^{2m}}+\frac{\binom{2m}{m}}{2^{2m}})$$

and

$$\mathbb{E}(\text{max},2m+1)=\frac{1}{2m+1}\sum_{i=m+1}^{2m+1}\frac{\binom{2m+1}{i}}{2^{2m+1}}.$$

(This is simple to code to get an idea of the behaviour, I've just not got round to it properly yet. Maybe it has a very simple closed form and this is a standard distribution, I'm not sure. )

Edit 17/10/23: When there are two choices, this is just a simple symmetric 1-dimensional random walk. After $N$ votes, [Wolfram](https://mathworld.wolfram.com/RandomWalk1-Dimensional.html) says that the expected absolute distance from the origin is approximately $\sqrt{\frac{2N}{\pi}}$. So the expected proportion of the larger vote is $\frac{1}{2}+\frac{1}{\sqrt{2\pi N}}$.
`);
