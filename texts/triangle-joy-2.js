/* Book text. Write in the book markup described at the top of books.js.
   Keep everything between the two backticks; don't type a backtick or a dollar sign followed by { inside. */
TEXT(String.raw`
We have a decent lower bound on the path length, see the [first post](book:triangle-joy).

For now, suppose that $n=t-1$, where $t=t_k=\frac{k(k+1)}{2}$ is the $k^{th}$ triangle number. Then we also have $t-k=t_{k-1}=\frac{k(k-1)}{2}$ and $t+(k+1)=t_{k+1}=\frac{(k+1)(k+2)}{2}$. “$1:t-1:k+2:t-k-2$” is one 'block' of sorts, with the edges of the triangle numbers being $t$, $t+k+1$ and $t$. This joins to the next block “$2:t-2:k+3:t-k-3$” via an edge of the triangle number $t-k$. I then think of these blocks as two ascending chains (starting from 1 and $k+2$) and two descending chains (starting from $t-1$ and $t-k-2$). The path fails when it hits itself, which first happens when the ascending chain starting from 1 hits the other ascending chain. This will happen at the beginning of the $k+2^{th}$ block - meaning that our path is of length $4(k+1)=2(1+\sqrt{1+8t})\approx4\sqrt{2}\sqrt{t}$. We can do better (with one simple trick!).

Instead, we use a block like “$1:t-1:k+2:t-2k-2$” with edges $t$, $t_{k+1}$ and $t_{k-1}$. We join to the next block with edge $t_{k-2}$, giving “$3:t-3:k+4:t-2k-4$”. Let $k$ be even. Now the ascending chains never hit each other, nor do the descending chains. The path stops when one of the ascending chains meets one of the descending chains. In fact, here we can do a bit better by ensuring that the higher ascending chain meets the higher descending chain. That is, we want $t-1$ to be even, i.e. $t=\frac{k(k+1)}{2}$ odd, so let's have $k\equiv2\text{ mod }4$.

The $l^{th}$ block is “$2l-1:t-2l+1:k+2l:t-2k-2l$”. Instead of considering the higher chains, we consider the lower chains. Suppose the path stops in the $l^{th}$ block - then either $2l-1=t-2k-2l$, or $2l-1=t-2k-2(l-1)$, i.e. $l=\frac{t-2k+1}{4}$ or $l=\frac{t-2k+3}{4}$. And so the path is of length $4(l-1)+3$ or $4(l-1)$, in other words $t-2k$ or $t-2k+1$. (Where the path stops depends on whether $t\equiv1\text{ mod }4$ or $t\equiv3\text{ mod }4$).

Finally, suppose in the 'worse-case' scenario, that $n=t_{k+1}-2=t+(k+1)-2=t+k-1$ (edit down below). Then we've found a path of length at least $t-2k=n-k+1$. That is, it's 'only' missing $k-1$ vertices in the graph $G$.

$k-1=\frac{-5+\sqrt{8n+17}}{2}\le\frac{1}{2}\sqrt{8n+17}=\sqrt{2n+17/4}$. For ease, I may just say that the number of missing vertices is at most $1.42\sqrt{n}$, as a crude upper bound for $\sqrt{2}$ that is easy to think about.

edit: this isn't the 'worse-case' scenario, it's actually $n=t_{k+4}-2$, i.e. one before the next triangle number that we can use in this scenario. In any case, we have an upper bound of something like $10\sqrt{n}$ for the number of missing vertices from a path.
`);
