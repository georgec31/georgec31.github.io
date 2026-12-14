/* Book text. Write in the book markup described at the top of books.js.
   Keep everything between the two backticks; don't type a backtick or a dollar sign followed by { inside. */
TEXT(String.raw`
Over July and August 2021, I worked under [Sean Eberhard's](https://randompermutations.com/) supervision on a conjecture concerning random permutations being trapped in maximal primitive groups. This was part of the [Cambridge Summer Research in Mathematics Program](https://www.maths.cam.ac.uk/opportunities/careers-for-mathematicians/summer-research-mathematics/information-for-students).

# Contents

+ 1 Introduction
  + 1.1 Semidirect and wreath products, Hamming and Johnson groups
+ 2 Our question
+ 3 The main strategy
  + 3.1 Commutator
  + 3.2 Product
  + 3.3 Conjugacy class size
  + 3.4 Galton-Watson Process Model
  + 3.5 The whole group
+ 4 Other points
  + 4.1 Johnson-2
  + 4.2 Character Theory
  + 4.3 Intransitive Subgroups
  + 4.4 Primitive group sizes
  + 4.5 Method of Moments
  + 4.6 Related areas
  + 4.7 Recap
+ References

# 1 Introduction

A motivating question: for $x_1, ..., x_k \in S_n$, what's the probability that

$$\langle x_1, ..., x_k \rangle = S_n?$$

This happens if and only if the $x_i$ are not all contained in some (proper) maximal subgroup of $S_n$. An incredibly useful theorem is the O'Nan-Scott Theorem, which classifies the maximal subgroups of $S_n$ as follows:

+ 1. $S_k \times S_{n-k}$, intransitive, a $k$-set stabilizer $(0 < k < n)$
+ 2. $S_{n/m} \wr S_m$, imprimitive, preserves a non-trivial partition $(1 < m < n)$
+ 3i. $AGL_d(p) = \mathbb{F}_p \rtimes GL_d(p)$, affine case $(n = p^d)$
+ 3ii. $S_k \wr S_d$ acting on $[k]^d = \{1, ..., k\} \times ... \times \{1, ..., k\}$, product case $(n = k^d)$
+ 3iii. For $T$ a nonabelian simple group $(n = |T|^{d-1})$, $T^d \rtimes (\mathrm{Aut}(d) \times S_d)/\mathrm{ker}$ acting on $T_{\mathrm{diag}} \backslash T^d$, diagonal case
+ 3iv. For $T$ a nonabelian simple group, $T \leq G \leq \mathrm{Aut}(T)$, almost simple case

Throughout, $S_n$ is acting on set $\Omega$ of size $n$, and $\omega^\pi$ is where $\pi$ sends the element $\omega \in \Omega$ (note this is the right action). A group $G$ is *transitive* if

$$\forall \omega_1, \omega_2 \in \Omega, \exists g \in G \text{ such that } \omega_1^g = \omega_2.$$

A group $G$ is *imprimitive* if there exists some non-trivial partition $\Omega = B_1 \sqcup B_2 \sqcup ... \sqcup B_m$, where

$$\forall g \in G, B_i^g = B_j \text{ for some } j,$$

and *primitive* otherwise.

In [Dix], Dixon showed that for $\pi, \pi'$ taken independently and uniformly at random from all of $S_n$, $\mathbb{P}(\langle \pi, \pi' \rangle \geq A_n) \to 1$, by showing that the probability that $\langle \pi, \pi' \rangle$ is trapped in any of the maximal subgroups other than $A_n$ tends to zero. Let $p_n$ be the probability that a pair of random permutations generates $A_n$ or $S_n$. Then more precisely, he showed that $p_n > 1 - \frac{2}{(\ln \ln n)^2}$ and then later, in [Bab1], Babai showed that $p_n > 1 - \frac{1}{n} + \mathcal{O}(n^{-2})$.

## 1.1 Semidirect and wreath products, Hamming and Johnson groups

The semidirect product of groups $G$ and $H$ is written as $G \rtimes H$. The group is dependent on a homomorphism $\phi : H \to \mathrm{Aut}(G)$, and the underlying set is $G \times H$, like in direct products but with the group operation defined as

$$(g_1, h_1) \bullet (g_2, h_2) = (g_1 \phi(h_1)(g_2), h_1 h_2).$$

Wreath products are an example of semidirect products. We look at three examples.

Case 2 in the O'Nan-Scott theorem, $S_{n/m} \wr S_m$. This can be viewed as *all* those permutations which preserve a partition $B_1 \sqcup B_2 \sqcup ... \sqcup B_m$. There are $m$ copies of $S_{n/m}$ which permute within one of the blocks, and then $S_m$ permutes the blocks. Here $n = m \cdot (n/m)$.

Case 3ii in the O'Nan-Scott theorem, $S_k \wr S_d$ acting on $[k]^d$, where there are $d$ copies of $S_k$, each of which permutes a copy of $[k]$ and $S_d$ permutes these. For example, when $d = 2$, we can regard $\Omega$ as the entries in a square with side length $\sqrt{n}$. Then this groups consists of those permutations which permute some of the rows, permute some of the columns and may transpose the square. Here $n = k^d$. We refer to $S_k \wr S_d$ acting on $[k]^d$ as the Hamming-$d$ group.

Finally, an example of the almost simple case. $S_m^{(d)}$ are the permutations on $d$-subsets of $[m]$, induced by permuting $S_m$. For example, when $d = 2$, these are the permutations moving the edges in a graph with $m$ vertices which arise by permuting the vertices. Here $n = \binom{m}{d}$. We refer to $S_m^{(d)}$ as the Johnson-$d$ group.

# 2 Our question

[EG] looks at a different type of random generation. Fix two non-trivial conjugacy classes $\mathcal{C}$ and $\mathcal{C}'$, then take $\pi$ uniformly at random from $\mathcal{C}$ and $\pi'$ uniformly at random from $\pi'$. [EG Theorem 1.1] shows that as long as the conjugacy classes don't have too many fixed points or two-cycles, then almost surely $\langle \pi, \pi' \rangle \geq A_n$. Let $c_j$ be the number of $j$-cycles present in any element of $\mathcal{C}$ (recalling that in $S_n$, conjugacy classes are cycle-types) (respectively $c_j'$ and $\mathcal{C}'$).

More precisely, assuming $c_1, c_1' = o(n^{2/3})$,

$$\mathbb{P}(\langle \pi, \pi' \rangle \geq A_n) = 1 - o(1) \text{ if and only if } (c_1 + c_2^{1/2})(c_1' + c_2'^{1/2}) = o(n).$$

The 'only if' part makes intuitive sense: if both conjugacy classes have lots of fixed points, then we expect a shared fixed point, so $\langle \pi, \pi' \rangle$ is likely to be intransitive. If there are lots of 2-cycles, we expect a shared fixed $k$-set, for some $k$, so again the group generated by the two permutations is likely to be intransitive.

However the 'if' shows that $\pi$ and $\pi'$ are unlikely to be trapped in the same maximal intransitive group, then it's also unlikely for both to lie in the same maximal transitive group, other than $A_n$.

Our question is from [EG] conjecture 4.11,

**Conjecture 2.1** Fix (nontrivial) conjugacy classes $\mathcal{C}$ and $\mathcal{C}'$ of $S_n$, take $\pi$ uniformly at random from $\mathcal{C}$ and $\pi'$ from $\mathcal{C}'$. Then almost surely $\langle \pi, \pi' \rangle$ is not contained in any maximal primitive groups other than $A_n$ and conjugates of $S_{\sqrt{n}} \wr S_2$.

We specifically look at $S_{\sqrt{n}} \wr S_2$ due to the following [EG Remark 4.10].

**Example** Let $\mathcal{C}$ and $\mathcal{C}'$ have cycle-type $2^{\sqrt{n}}$. Then we can see that with probability $\sim e^{-4}$, $\pi$ and $\pi'$ have disjoint support, in which case they lie in $S_{\sqrt{n}} \wr S_2$, since $\pi$ may be regarded as the permutation which swaps the first two rows of a square of size $n = \sqrt{n}^2$ and $\pi'$ as the permutation which swaps the third and fourth rows.

More generally, if $\mathcal{C}$ has support size $k\sqrt{n}$, with every cycle length appearing a multiple of $\sqrt{n}$ times, similarly for $\mathcal{C}'$ and $k'$, then

$$\mathbb{P}(\mathrm{supp}(\pi) \cap \mathrm{supp}(\pi') = \varnothing) \to e^{-kk'}.$$

Yet if we look at Hamming-$d$ for $d > 2$, we start to get unlucky. Suppose $\mathcal{C}$ and $\mathcal{C}'$ both consist of $m^{d-1}$ 2-cycles. Then

$$\begin{aligned} \mathbb{P}(\mathrm{supp}(\pi) \cap \mathrm{supp}(\pi') = \varnothing) &= (1 - \mathbb{P}(\mathrm{supp}(\pi)_i \in \mathrm{supp}(\pi')))^{2m^{d-1}} \\ &= (1 - \frac{2m^{d-1}}{n})^{2m^{d-1}} \\ &= ((1 - \frac{1}{m/2})^{m/2})^{4m^{d-2}} \\ &\to (e^{-1})^{4m^{d-2}} \\ &\to 0. \end{aligned}$$

# 3 The main strategy

**Definition** The *support* of a permutation $\pi \in \mathrm{Sym}(\Omega)$ is the complement of the fixed points, i.e. $\mathrm{supp}(\pi) = \{\omega \in \Omega : \omega^\pi \neq \omega\}$.

**Definition** The *minimum degree* of a group is the smallest support size amongst non-identity elements.

For example, $\mathrm{mindeg}(\langle \pi \rangle) = d$ when $\pi$ is a $d$-cycle, $\mathrm{mindeg}(S_n) = 2$ and $\mathrm{mindeg}(A_n) = 3$.

**Theorem 3.1** For $G$ a primitive subgroup of $S_n$ not containing $A_n$, $G$ has minimal degree at least $(\sqrt{n} - 1)/2$ [Bab2].

**Theorem 3.2** (Uses CFSG - Classification of Finite Simple Groups) For a primitive group $G$ of minimum degree less than $n/3$, either $G$ contains $A_n$ or $G$ is of the Hamming of Johnson types. [GM]

**Theorem 3.3** (Uses CFSG) For a primitive group $G$ of minimum degree $<< n^{2/3}$, either $G$ contains $A_n$ or $G$ is the Hamming-2 group $S_{\sqrt{n}} \wr S_2$ or the Johnson-2 group $S_m^{(2)}$ (where $n = \binom{m}{2}$).[EKF Corollary 7.3]

Our aim is to find some element in $\langle \pi, \pi' \rangle$ which has small support so we can use at least one of these results, but Theorem 3.1 would be best.

**Lemma 3.4** If we show Conjecture 2.1 holds for conjugacy classes of order $p$ and $p'$, where $p$ and $p'$ are primes, then it holds for all conjugacy classes (where the order of a conjugacy class is the order of a representative element of that conjugacy class).

**Proof** Let $\mathcal{C}$ have cycle-type $1^{c_1} 2^{c_2} 3^{c_3} ...$ and $\mathcal{C}'$ have cycle-type $1^{c_1'} 2^{c_2'} 3^{c_3'} ...$. Since $\mathcal{C}$ is non-trivial, there exists some $d > 1$ such that $c_d > 0$. Then choose a prime divisor $p$ of $d$, and by raising $\pi \in \mathcal{C}$ to a suitable power $K$, we obtain a permutation consisting of fixed points and $p$-cycles. Say this new permutation $\pi^K$ is in conjugacy class $\mathcal{C}_K$. Then choosing a element $\pi$ of $\mathcal{C}$ uniformly at random and raising to the power $K$ is equivalent to choosing an element of $C_K$ uniformly at random. Similarly for $\pi'$, $\mathcal{C}'$, $\pi'^{K'}$ and $\mathcal{C}_{K'}$. Since $\langle \pi^K, \pi'^{K'} \rangle \leq \langle \pi, \pi' \rangle$, if $\langle \pi^K, \pi'^{K'} \rangle$ is almost surely not contained in any maximal primitive groups other than $A_n$ or conjugates of $S_{\sqrt{n}} \wr S_2$, then $\langle \pi, \pi' \rangle$ is as well. ∎

Unless specified otherwise, I'll assume $\pi$ and $\pi'$ have the same size support.

## 3.1 Commutator

**Theorem 3.5** (1) If $n^{1/2} << |\mathrm{supp}(\pi)| << n^{3/4}$, then $\langle \pi, \pi' \rangle$ is almost surely not contained in any maximal primitive groups other than $A_n$.

(2) More generally, if $|\mathrm{supp}(\pi)| \sim n^{1-\epsilon}$, for some fixed $\frac{1}{2} > \epsilon > 0$, then $\langle \pi, \pi' \rangle$ is almost surely not contained in any maximal primitive groups other than $A_n$.

**Proof** (1) The support of the commutator consists of $\mathrm{supp}(\pi) \cap \mathrm{supp}(\pi')$ and those points that get sent to this region by one of $\pi$ and $\pi'$, so $\mathrm{supp}([\pi, \pi'])$ has size at most 3 times the size of the intersection. Thus $|\mathrm{supp}([\pi, \pi'])| \sim \frac{|\mathrm{supp}(\pi)||\mathrm{supp}(\pi')|}{n}$, so

$$0 < |\mathrm{supp}([\pi, \pi'])| < n^{1/2}.$$

(2) Consider the trajectory under $[\pi, \pi']$ of some point $1 \in \Omega$. At each step ($\pi$, $\pi'$, $\pi^{-1}$ or $\pi'^{-1}$), the trajectory may be fixed by previous decisions, or if not, a decision is made whether the point lands in the support or not.

**Example** Suppose $1 \in \mathrm{supp}(\pi)$ and $1^\pi \in \mathrm{supp}(\pi')$ but every other point in the trajectory is outside the supports. We get the following: $1 \mapsto 1^\pi \mapsto 1^{\pi\pi'}$. Then $1^{\pi\pi'} \mapsto 1^{\pi\pi'\pi^{-1}} = 1^{\pi\pi'}$ since we've decided this point is outside the support. The next step is forced $1^{\pi\pi'} \mapsto 1^{\pi\pi'\pi'^{-1}} = 1^\pi$. Overall $1^{[\pi, \pi']} = 1^\pi$. Then we see $1^\pi \mapsto 1^{\pi^2} \mapsto 1^{\pi^2\pi'} = 1^{\pi^2} \mapsto 1^{\pi^2\pi^{-1}} = 1^\pi \mapsto 1^{\pi\pi'^{-1}}$, i.e. $1^{[\pi, \pi']^2} = 1^{\pi\pi'^{-1}}$. Finally $1^{\pi\pi'^{-1}} \mapsto 1^{\pi\pi'^{-1}\pi} = 1^{\pi\pi'} \mapsto 1^{\pi\pi'^{-1}\pi'} = 1^\pi \mapsto 1^{\pi\pi^{-1}} = 1 \mapsto 1^{\pi'^{-1}} = 1$, so $1^{[\pi, \pi']^3} = 1$.

We call landing in the support a *success* and landing outside the support a *failure*. There is the chance that, for example, $1^{\pi\pi'} = 1$, i.e. the trajectory ends up at a point already visited (when this isn't guaranteed). This is highly unlikely with our current support size.

In reality, we don't get to choose our successes and failures, but these happen with certain probabilities, namely the probability of success is $\delta = \frac{|\mathrm{supp}(\pi)|}{n} = n^{-\epsilon}$ and the probability of failure is $1 - \delta$. $s$ successes gives rise to a cycle of length at most $2s - 1$ and so the proportion of $2s - 1$ cycles in $[\pi, \pi']$ is approximately $\delta^s(1 - \delta)^{2s}$ (since a cycle of length $2s - 1$ created by $s$ successes also requires $2s$ failures).

Then choose some $s$ such that $2s - 1$ is prime and $n^{-1} < \delta^s(1 - \delta)^{2s} \approx \delta^s < n^{-1/2}$, i.e. $n^{-1} < n^{-\epsilon s} < n^{-1/2}$, so $s \in (\frac{1}{2\epsilon}, \frac{1}{\epsilon})$ (such $s$ exists by Bertrand's postulate). Then raise $[\pi, \pi']$ to a suitable power (call it $K$) such that the only points left in the support are those that in cycles of length divisible by $2s - 1$ in $[\pi, \pi']$. Then

$$0 < |\mathrm{supp}([\pi, \pi']^K)| < n^{1/2},$$

so $\mathrm{mindeg}(\langle \pi, \pi' \rangle) < n^{1/2}$, so the only maximal primitive group that $\langle \pi, \pi' \rangle$ can be contained in is $A_n$. ∎

## 3.2 Product

If both conjugacy classes consist of just 2-cycles, then the product $\pi\pi'$ has an even number of every length cycle, so we can consider splitting this product into two permutations, each on a set of size $n/2$. This led us to consider what the distribution of these two permutations (which are the same) is. It's not uniform, which can be seen via the expected number of fixed points. For a permutation $\pi$ taken uniformly at random from all of $S_n$,

$$\begin{aligned} \mathbb{P}(x \in 1\text{-cycle}) &= \mathbb{P}(x^\pi = x) = \frac{1}{n} \\ \mathbb{P}(x \in 2\text{-cycle}) &= \mathbb{P}(x^\pi \neq x, x^{\pi^2} = x) = \frac{n-1}{n}\frac{1}{n-1} = \frac{1}{n} \\ &... \\ \mathbb{P}(x \in d\text{-cycle}) &= \frac{1}{n}. \end{aligned}$$

Thus the expected number of total fixed points in two random permutations is 2, but the number of expected fixed points in $\pi\pi'$ for both all 2-cycles is $\frac{n}{n-1}$.

We considered other distrubtions, such as the Ewens sampling formula. We looked at [BFJL] and [Bov] (which says that for $\epsilon > 0$ and $\alpha \in (0, 1)$,

$$n^{-\alpha} << \mathbb{P}(\sigma \in S_n : \mathrm{mindeg}(\langle \sigma \rangle) > n^\alpha) << n^{\epsilon - \alpha}$$

as $n \to \infty$. We would use something similar to this with $\alpha = 1/2$.), hoping to find a technique that we could use. Consider a set $Q$ of sufficiently large primes, we expect there to be some cycle in the cycle distribution of the product to be divisible by some $p \in Q$. But then we hope there to be few enough points in cycles of length divisible by this particular $p$. Then by raising the product to a suitable power, we can find a permutation in $\langle \pi, \pi' \rangle$ where the only points in the support are those who are in $p$-divisible cycles in the product.

For example, Lemma 14 in [BFJL]: Let $\pi \sim \mathrm{ESF}(\alpha, n)$. For each $0 < \beta < 1$, there exists $\lambda \in (0, 1)$ such that if we define the set

$$Q_n = \{d < n^\beta : \text{there exists a prime } p > n^{\lambda\beta} \text{with } p | d\},$$

then

$$\mathbb{P}(\exists C_d = 1 \text{ with } d \in Q_n) = 1 - \mathrm{o}(1),$$

(where $C_d$ is the number of cycles of length $d$ in $\pi$).

and Lemma 15: Let $\pi$, $\beta$, $\lambda$ and $Q_n$ be as above, then

$$\mathbb{P}(\exists d \in Q_n \text{ such that } d^2 \nmid \Phi(\pi) \text{ and } C_d = 1) = 1 - \mathrm{o}(1),$$

(where $\Phi(\pi) = \prod_{l=1}^n l^{C_l}$, so the order of $\pi$ divides $\Phi(\pi)$).

By defining 'sufficiently large' and 'few enough' more tightly, we'd hope to show $\mathrm{mindeg}(\langle \pi, \pi' \rangle) < n^{1/2}$.

**Conjecture 3.6** When $\mathcal{C} = \mathcal{C}'$ both have supports consisting solely of $p$-cycles and $|\mathrm{supp}(\pi)| = n^{1-\epsilon}$, then

(a) if $p - 1 | d - 1$, then $\mathbb{E}C_d \approx n^{1 - \epsilon\frac{d-1}{p-1}}$

(b) otherwise, $\mathbb{E}C_d < 1$,

where $C_d$ is the number of points in $d$-cycles in the product $\pi\pi'$. Part (a) uses the Galton-Watson process, see section 3.4. An approximate reason for (b) is that a 'coincidence' is needed, that is, $1^{(\pi\pi')^d} = 1$ when this isn't guaranteed. This has probability around $\frac{1}{n}$.

We then want $0 < 1 - \epsilon\frac{d-1}{p-1} < \frac{1}{2}$, for some $d$ such that $p - 1 | d - 1$. This works particularly well when $p = 2$, since there exists a prime $d$ in the range $(1 + \frac{1}{2\epsilon}, 1 + \frac{1}{\epsilon})$ by Bertrand's postulate. Thus by raising $\pi\pi'$ to a suitable power, the support consists of those points in $d$-divisible length cycles.

Now assume $p > 2$ and suppose $\frac{1}{6} < \epsilon < \frac{1}{3}$, so $3 \in (\frac{1}{2\epsilon}, \frac{1}{\epsilon})$. $\gcd(3(p-1) + 1, k(p-1) + 1) = 1$, for $k = 0$, 1, 2, 4 and 5. Let $K = p(2(p-1) + 1)(4(p-1) + 1)(5(p-1) + 1)$. Then $(\pi\pi')^K$ has support size between 0 and $n^{1/2}$. I worked on similar arguments up to $\epsilon \sim \frac{1}{20}$: this isn't a concrete obstruction, and the commutator ended up being the better word for these conjugacy classes.

## 3.3 Conjugacy class size

**Theorem 3.7** If $\mathcal{C}$'s support consists of $p$-cycles and is of size $\delta n$, where $\delta > C\frac{p}{2(p-1)}$ for some $C > 1$, then almost surely $\langle \pi, \pi' \rangle$ isn't contained in any maximal primitive groups other than $A_n$.

**Proof** By Lemma 4.9 from [EG], if the number of cycles in $\mathcal{C}$ is less than $cn/2$, where $c < 1$, then the probability that $\langle \pi, \pi' \rangle$ is contained in any maximal primitive group other than $A_n$ tends to zero as $n$ tends to infinity. ∎

## 3.4 Galton-Watson Process Model

A 'parent' (point in $\Omega$) has $p - 1$ 'children', corresponding to the $p - 1$ points reachable by $\pi$ (respectively $\pi'$), who survive or go extinct if they lie inside or outside the support of $\pi'$ (resp. $\pi$). The survival probability is $\delta$ where $\delta = \frac{|\mathrm{supp}(\pi)|}{n}$. Extinction is almost certain when $(p - 1)\delta \leq 1$, otherwise the extinction probability $q$ is the smaller solution to $\delta q^{p-1} - q + 1 - \delta = 0$. The proportion of points in extinction components is $q^2$. If a tree survives, then at some point in the component, a 'coincidence' happens, where we reach some point that's already been hit when this is not guaranteed.

When $\delta = n^{-\epsilon}$, if extinction isn't almost certain, so that $p - 1 \geq n^\epsilon$, then $q$ is approximately $1 - n^{-\epsilon}$, so most points end up in extinction cycles anyway. A cycle of length $d$, where $p - 1 | d - 1$, requires a point in the cycle to land in a support, which has probability $n^{-\epsilon}$, $\frac{d-1}{p-1}$ times, which is an explanation for Conjecture 3.6 (a).

**Theorem 3.8** When the support of $\mathcal{C}$ consists of 2-cycles and is of size $\delta n$ for some $n^{-1/2} < \delta < 1$, then almost surely $\langle \pi, \pi' \rangle$ isn't contained in any maximal primitive group other than $A_n$.

**Proof** By the Galton-Watson process argument, all points are in extinction components. Then the chance that a given point is in a $d$-cycle is $d\delta^{d-1}(1 - \delta)^2$. Choose a particular prime $r$, then we expect there to be $\frac{nr\delta^{r-1}(1-\delta)^2}{(1-\delta^r)^2}$ points in cycles of length divisible by $r$. Take $r$ to approximately $\frac{0.51\log(n)}{\log(1/\delta)}$, so that we can get to down to support size $\sim n^{0.49}$ by raising the product $\pi\pi'$ to a suitable power, leaving in the support only those points in cycles of length divisible by $r$ in the product. ∎

When $p = 3$,

$$\mathbb{P}(1 \in \text{extinction } 2k + 1 - \text{cycle}) = \delta^k(1 - \delta)^{k+2}C_{k+1},$$

where $C_m = \frac{1}{m+1}\binom{2m}{m}$ is the $m$th Catalan number. For $\delta < 1/2$, all points are in extinction cycles, so we should be able to choose a suitable prime $r$ such that there are between 1 and $n^{1/2}$ points in cycles of length divisible by $r$. These probabilities are harder to sum than in the $p = 2$ case, i.e. we don't have a closed form for the sum. It's possible we could find the extinction cycle-length distributions for $p = 5, 7, ...$, however these would also be more complicated than the $p = 2$ case.

## 3.5 The whole group

When $|\mathrm{supp}(\pi)|$ is greater than $n^{1-\epsilon}$ for every $\epsilon > 0$ (e.g. support size is $\frac{n}{\log n}$), then, depending on $p$, some points will be in 'extinction' components and some will be in 'survival' components. I suspect that $\langle \pi, \pi' \rangle$ restricted to a component is likely to be at least $A_{n'}$, where $n'$ is the size of the component. I've shown that this is the case for some small components

**Example** Suppose we have the $p$-cycle $(1\ 2\ ...\ p)$ in $\pi$ and the $p$-cycle $(1\ 2'\ ...\ p')$ in $\pi'$. Suppose 2, 3, ..., $p$ are fixed points of $\pi'$ and that $2'$, $3'$, ..., $p'$ are fixed points of $\pi$. From now on, we'll refer to the permutations just restricted to the component $\{1, 2, ..., p, 2', ..., p'\}$.

$[\pi, \pi'] = (1\ p'\ p)$. By some conjugation, we can then get all 3-cycles of the form $(1\ 2\ c)$, then with some more conjugation, we can get all 3-cycles of the form $(1\ b\ c)$, from which we can get all 3-cycles via $(1\ a\ d)(1\ b\ c)(1\ d\ a) = (a\ b\ c)$, which generates the alternating group.

We hope that for large 'survival' components, at least $A_{n'}$ is almost surely generated, by a similar argument to Theorem 3.7, concerning conjugacy class sizes.

# 4 Other points

## 4.1 Johnson-2

Hamming-2 appears with probability bounded away from zero for some conjugacy classes since two suitable permutations can have non-intersecting supports. Although Johnson-2 has similar 'statistics' (namely size and minimum degree) which makes it difficult to rule out via broad techniques, it's hard for $\langle \pi, \pi' \rangle$ to lie in Johnson-2 since any two elements of Johnson-2 have supports with non-empty intersection. For example, consider two 2-cycles in $S_m$ with disjoint supports, e.g (12) and (34) and the permutations induced by them in $S_{\binom{m}{2}}$. These are both products of $m - 2$ transpositions, e.g. (12) gives rise to $(13\ 23)(14\ 24)...(1m\ 2m)$. Then the intersection of the supports is the set of edges (that is, elements of $\Omega$) $\{13, 23, 14, 24\}$ (and there's extra structure required but I don't think it's needed for the probability tending to zero). This has probability

$$\binom{m-2}{2}^2 (1 - \frac{2(m-2)}{n})^{2(m-4)} \frac{2}{\frac{n(n-1)}{2}\frac{(n-2)(n-3)}{2}} = \mathcal{O}(\frac{m^4}{n^4}) \to 0.$$

## 4.2 Character Theory

I thought this could be useful since the character theory of the symmetric group has been studied a lot and there's a bijection between irreducible characters and conjugacy classes. I tried the following, in which I used the result that a group $G$ is 2-transitive if and only if $\pi_X = 1 + \chi$ where $\pi_X$ is the permutation character and $\chi$ is some irreducible character.

Suppose $\langle \pi, \pi' \rangle \leq G$ for some 2-transitive $G$ not containing $A_n$. Then $\pi_X = 1 + \chi$ for some irreducible character $\chi$. Assuming permutation $\sigma$ has at most $n^{o(1)}$ cycles of length less than $m$, $|\chi(\sigma)| \leq \chi(1)^{\frac{1}{m} + o(1)}$ for every irreducible character $\chi$. We can find an upper bound for $\chi(1)$, so an upper bound for $|\chi(\sigma)|$, so an upper bound for $\pi_X(\sigma)$ and then an upper bound for $|\mathrm{fix}(\sigma)|$. Hence a lower bound for $|\mathrm{supp}(\sigma)|$. But we already have this from the result that for 2-transitive $G$ not containing $A_n$, $\mathrm{mindeg}(G) > n/4$ [DM Theorem 5.4A].

## 4.3 Intransitive Subgroups

By [EG], if we've few enough fixed points and 2-cycles, we're likely to generate at least the alternating group, whereas if we've sufficiently many fixed points or 2-cycles, we're unlikely to generate at least the alternating group, since we fix a $k$-set and so are trapped in a intransitive subgroup. It might be useful to look at the set-wise stabiliser subgroups of primitive groups and work on this would be useful for one of the $p = 2$ cases we've not dealt with, namely when $\frac{|\mathrm{supp}(\pi)|}{n} > \delta$ for all $\delta \in (0, 1)$.

## 4.4 Primitive group sizes

I'd hoped to show that $\mathbb{P}(\pi, \pi' \text{ in small primitive } G) \to 0$ where small means $|G| < \exp(n^{1/3}\log n)$, via techniques similar to [Ba1] but my bounds weren't tight enough. If $G$ is not small, then $G$ is one of our allowed groups or Johnson-2. [Bab1] shows and uses results such as:

- The number of simple groups of order $m$ is $\mathcal{O}(m \log m)$
- The number of characteristically simple groups of order at most $m$ is $\mathcal{O}(\frac{m}{\log m})$
- The number of subgroups of a group of order $m$ is at most $m^{\log m}$
- The number of inequivalent characteristically simple transitive groups of order $m$ is $\mathcal{O}(m^{1 + \log m})$
- The number of inequivalent maximal primitive groups of degree $n$ is at most $\exp_2((\log^4 n)(1 + o(1)))$
- For $M \leq S_n$, the number of subgroups of $S_n$, equivalent to $M$ is at most $\frac{n!}{|M|}$

## 4.5 Method of Moments

When we're trying to find the distribution of cycles in some word (e.g. product or commutator), we would apply the method of moments, which is a combination of the Markov inequality and the Chebyshev inequality.

**Markov inequality** For $X$ a non-negative random variable,

$$\mathbb{P}(X \geq \lambda) \leq \frac{\mathbb{E}X}{\lambda}.$$

**Chebyshev inequality** For $X$ a random variable with finite variance,

$$\mathbb{P}(|X - \mathbb{E}X| \geq \sigma) \leq \frac{VarX}{\sigma^2}.$$

Chebyshev's inequality can be used to show that there exists at least one cycle with length in $Q$ and for such a specific length, Markov's inequality can be used to show that there aren't too many cycles of this length.

## 4.6 Related areas

Work has been done on classifying maximal subgroups of other finite groups, for example Aschbacher classified the maximal subgroups of the classical finite simple groups (which includes $PSL_n(q)$), as seen in [KL]. There has also been work done on random generation, for example the paper by Liebeck and Shalev which showed that for finite simple $G_0$ and group $G$, where $G_0 \leq G \leq Aut(G_0)$, $\mathbb{P}(G) \to 1$ as $|G| \to \infty$, where $\mathbb{P}(G)$ is the probability that two randomly chosen elements of $G$ generate at least $G_0$ [LS].

## 4.7 Recap

For the symmetric case, i.e. $\mathcal{C} = \mathcal{C}'$, we're done if $|\mathrm{supp}(\pi)| << n^{1/2}$ or $|\mathrm{supp}(\pi)| \sim n^{1-\epsilon}$ for $\epsilon \in (0, \frac{1}{2})$ or $|\mathrm{supp}(\pi)| > \frac{p}{2(p-1)}n$ (assuming $\pi$ consists of $p$-cycles and fixed points). And if $\pi$ only contains 2-cycles and fixed points, we're done so long as $|\mathrm{supp}(\pi)| < \delta n$ for some $n^{-1/2} < \delta < 1$.

# References

[Bab1] Babai, L. (1989). The probability of generating the symmetric group. *Journal of Combinatorial Theory, Series A*, 52(1), pp.148–153.

[Bab2] Babai, L. (1981). On the Order of Uniprimitive Permutation Groups. *The Annals of Mathematics*, 113(3), p.553.

[Bov] Bovey, J.D. (1980). The Probability that some Power of a Permutation has Small Degree. *Bulletin of the London Mathematical Society*, 12(1), pp.47–51.

[BFJL] BRITO, G., FOWLER, C., JUNGE, M. and LEVY, A. (2018). Ewens Sampling and Invariable Generation. *Combinatorics, Probability and Computing*, 27(6), pp.853–891.

[Dix] Dixon, J.D. (1969). The probability of generating the symmetric group. *Mathematische Zeitschrift*, 110(3), pp.199–205.

[DM] Dixon, J.D. and Mortimer, B. (1996). *Permutation Groups.* New York, Ny Springer New York.

[EG] Eberhard, S. and Garzoni, D. (2021). Random generation with cycle type restrictions. *Algebraic Combinatorics*, 4(1), pp.1–25.

[EKF] Eberhard, S., Koukoulopoulos, D. and Ford, K. (2016). Permutations contained in transitive subgroups. *Discrete Analysis*, pp.1–34.

[GM] Guralnick, R. and Magaard, K. (1998). On the Minimal Degree of a Primitive Permutation Group. *Journal of Algebra*, 207(1), pp.127–145.

[KL] Kleidman, PeterB. and Liebeck, MartinW. (1988). A survey of the maximal subgroups of the finite simple groups. *Geometriae Dedicata*, 25(1-3).

[LS] Liebeck, M.W. and Shalev, A. (1995). The probability of generating a finite simple group. *Geometriae Dedicata*, 56(1), pp.103–113.
`);
