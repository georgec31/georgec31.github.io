/* Book text. Write in the book markup described at the top of books.js.
   Keep everything between the two backticks; don't type a backtick or a dollar sign followed by { inside. */
TEXT(String.raw`
Between June and September 2023, I did my MSc thesis under the supervision of [Peter Jossen](https://www.kcl.ac.uk/people/peter-jossen). If polynomials $f$ and $g$ are linearly equivalent (that is, $g(X)=f(aX+b)$ where $a\in\mathbb{C}^*$ and $b\in\mathbb{C}$), then their corresponding sheaves $f_{*}\underline{\mathbb{Q}}$ and $g_{*}\underline{\mathbb{Q}}$ are isomorphic. The aim was to find a counterexample to the converse.

We prove the converse is true up and to and including degree six, but find two counterexamples at degree seven. When we just look at indecomposable polynomials, we have essentially found all counterexamples. The thesis ends with a conjecture on how much we can reduce general polynomials to indecomposable polynomials.

**edit**: as it stands, the conjecture is incorrect but it may still work. However, I don't have a reason why it should hold other than it would be nice and that counterexamples in general are difficult to find.

Are the primitive groups which admit two inequivalent permutation representations that end up being equivalent as group representations precisely those which are 2-transitive but not 3-transitive?

# Contents

+ Abstract
+ 1 Introduction
  + 1.1 Context
+ 2 Monodromy
  + 2.1 Sheaves
  + 2.2 Critical Values
  + 2.3 Monodromy Actions
  + 2.4 Action Examples
  + 2.5 Monodromy Representations
+ 3 Hurwitz Spaces
  + 3.1 The Riemann Existence Theorem
  + 3.2 Proving 3.1.5
  + 3.3 Permutation Matrices
+ 4 Counterexamples
  + 4.1 Primitive Monodromy Groups
    + 4.1.1 Degree Four
    + 4.1.2 Degree Six
    + 4.1.3 Degree Seven
    + 4.1.4 Rational Coefficients
  + 4.2 Decomposing Polynomials
+ References

# Abstract

When complex polynomials $f$ and $g$ are linearly equivalent, that is $g(x) = f(ax+b)$, where $a \in \mathbb{C}^*$ and $b \in \mathbb{C}$, then their corresponding direct image sheaves $f_*\underline{\mathbb{Q}}$ and $g_*\underline{\mathbb{Q}}$ are isomorphic. We answer a question of Peter Jossen, namely that the converse is false. That is, there exist linearly inequivalent polynomials whose direct images sheaves are isomorphic.

# 1 Introduction

We begin in Section 2.1 by explaining the meaning of the abstract. What is $f_*\underline{\mathbb{Q}}$, the pushforward under polynomial $f$ of locally constant sheaf $\underline{\mathbb{Q}}$? We can convert this problem to representation theory, since by 2.5.2, $f_*\underline{\mathbb{Q}}$ and $g_*\underline{\mathbb{Q}}$ are isomorphic if and only if the polynomials $f$ and $g$ have the same critical values and isomorphic monodromy representations.

For the rest of Section 2, we describe monodromy. Polynomials $f$ and $g$ have isomorphic monodromy actions if and only if they are linearly equivalent. The problem reduces to finding polynomials $f$ and $g$ with monodromy actions which are not isomorphic but their monodromy representations are isomorphic.

By the Riemann Existence Theorem, we only need to describe suitable monodromy actions to show a counterexample exists, rather than stating the polynomials explicitly. By suitable monodromy action, we mean that the Hurwitz Genus Formula is satisfied and there is full ramification at infinity. This is useful because finding a polynomial with a given monodromy action is computationally difficult.

The problem of finding a counterexample is reduced to describing the monodromy actions of two polynomials. This turns wholly into permutation group theory and linear algebra. This is done in Section 3.3.

Then in Section 4, we prove that the converse is true up to degree 6, and show two counterexamples at degree 7. We also show that there are finitely many types of counterexamples for indecomposable polynomials.

## 1.1 Context

The problem of finding a counterexample to the converse fits into the wider family of isospectral problems. The spectrum of a bounded linear operator is its set of eigenvalues, listed increasingly and counting multiplicity. We are looking for two objects which are not isomorphic but that have the same spectra. The most famous example of this is Kac's 'hearing the sound of a drum' [7].

# 2 Monodromy

## 2.1 Sheaves

This sheaf theory introduction can be seen at the beginning of [2] or the beginning of Chapter II of [6].

**Definition 2.1.1.** Let $\mathcal{C}$ be a category and $X$ be a topological space. A *presheaf* $\mathrm{F}$ is a contravariant functor from the category of open sets in $X$ with inclusions to $\mathcal{C}$.

To see this definition more concretely and not in category theoretic language, a *presheaf* $\mathrm{F}$ of vector spaces on topology $X$ assigns to each open set $U$ a vector space $\mathrm{F}(U)$, together with 'restriction functions', $res_{V,U}$ whenever $U \subset V$, such that $res_{U,U} = id_U$ and for $U \subset V \subset W$, $res_{V,U} \circ res_{W,V} = res_{W,U}$.

**Example 2.1.2.** We can take the presheaf of differentiable functions on open subsets of a differentiable manifold. That is, for an open set $U \subset M$, where $M$ is the differentiable manifold, $\mathrm{F}(U)$ is the set of differentiable functions on $U$.

**Example 2.1.3.** We could also consider the constant presheaf of abelian groups. For a fixed abelian group $A$, $\mathrm{F}(U) = A$ for every open $U$, with all restrictions being the identity on $A$.

**Definition 2.1.4.** A *sheaf* $\mathcal{F}$ is a presheaf $\mathrm{F}$ that also satisfies the following condition: for an open cover $\{U_i\}$ of open $U \subset X$ and elements $\{f_i \in \mathrm{F}(U_i)\}$ such that for every pair $\{i, j\}$, $res_{U_i, U_i \bigcap U_j}(f_i) = res_{U_j, U_i \bigcap U_j}(f_j)$, there exists a unique $f \in \mathrm{F}(U)$ such that for each $i$, $res_{U,U_i}(f) = f_i$.

**Definition 2.1.5.** Elements of $\mathcal{F}(U)$ are called *sections* of $\mathcal{F}$ over $U$.

**Example 2.1.6.** The constant presheaf is rarely a sheaf. Indeed take sections $s \neq s' \in A = \mathrm{F}(\varnothing)$, assuming $|A| > 1$. However, $s$ and $s'$ must be equal when restricted to the empty covering of the empty set. Thus, for a general sheaf $\mathcal{F}$, $|\mathcal{F}(\varnothing)| = 1$.

However, we can *sheafify* the constant presheaf to make the *locally constant sheaf* $\underline{A}$. $\underline{A}(U)$ is a direct sum of copies of $A$, indexed by the connected components of $U$.

In our context, we can take $X = \mathbb{C}$ and let $\underline{\mathbb{Q}}$ by the locally constant sheaf on $X$. For open $U \subset X$, $\underline{\mathbb{Q}}(U) = \{\text{locally constant functions } h : U \to \mathbb{Q}\}$.

**Definition 2.1.7.** Let $f : X \to Y$ be a continuous map of topological spaces and let $\mathcal{F}$ be a sheaf on $X$. The *pushforward* or *direct image* sheaf $f_*\mathcal{F}$ on $Y$ is defined by

$$f_*\mathcal{F}(V) = \mathcal{F}(f^{-1}(V)),$$

whenever $V$ is open in $Y$.

With our example, for open sets $U$ in $\mathbb{C}$,

$$f_*\underline{\mathbb{Q}}(U) = \{\text{locally constant functions } h : f^{-1}(U) \to \mathbb{Q}\},$$

where $f$ is a complex polynomial. We can naturally view the $f_*\underline{\mathbb{Q}}(U)$ as vector spaces, making this a sheaf of vector spaces. The restrictions are the natural restrictions of functions. Note that for all but finitely many points, the *branch points*, $|f^{-1}(z)| = n$, where $n$ is the degree of the polynomial.

Finally we give a bit more sheaf theoretic language to work from.

**Definition 2.1.8.** Let $\mathcal{F}$ and $\mathcal{G}$ be sheaves in category $\mathcal{C}$ on topological space $X$. A *sheaf morphism* $\eta : \mathcal{F} \to \mathcal{G}$ is defined by morphisms $\eta_U : \mathcal{F}(U) \to \mathcal{G}(U)$ in $\mathcal{C}$ which commute with restriction. In other words, the square below commutes for all open $U$ in $X$.

$$\begin{CD} \mathcal{F}(V) @>{res^{\mathcal{F}}_{V,U}}>> \mathcal{F}(U) \\ @V{\eta_V}VV @VV{\eta_U}V \\ \mathcal{G}(V) @>{res^{\mathcal{G}}_{V,U}}>> \mathcal{G}(U) \end{CD}$$

Alternatively, since sheaves $\mathcal{F}$ and $\mathcal{G}$ on $X$ are in fact functors, a *sheaf morphism* $\eta : \mathcal{F} \to \mathcal{G}$ is a natural transformation.

Since we have objects and morphisms, that makes $\mathbf{Sh}(X)$ a category, with objects being sheaves and morphisms being sheaf morphisms. The definition of a *sheaf isomorphism* comes from category theory. Since we have a category, we can say that $f_*$ is a *pushforward functor* from $\mathbf{Sh}(\mathbb{C})$ to $\mathbf{Sh}(\mathbb{C})$.

**Proposition 2.1.9.** *Let $f$ and $g$ be linearly equivalent complex polynomials. Then the direct image sheaves $f_*\underline{\mathbb{Q}}$ and $g_*\underline{\mathbb{Q}}$ are isomorphic.*

*Proof.* We first show that $\underline{\mathbb{Q}} \cong \phi_*\underline{\mathbb{Q}}$ as sheaves on $\mathbb{C}$, where $\phi(z) = az + b$ for $a \in \mathbb{C}^*$ and $b \in \mathbb{C}$. Define

$$\begin{aligned} &\eta : \underline{\mathbb{Q}} \to \phi_*\underline{\mathbb{Q}} \\ &\eta_U : \underline{\mathbb{Q}}(U) \to \phi_*\underline{\mathbb{Q}}(U) \\ &\eta_U : \{\text{locally constant } h : U \to \mathbb{Q}\} \to \{\text{locally constant } h : \phi^{-1}(U) \to \mathbb{Q}\} \end{aligned}$$

by $\eta_U(h) = h \circ \phi$. Informally, we can write $\eta = \circ\phi$. The sheaf morphism $\eta$ has an inverse since $\eta^{-1} = \circ\phi^{-1}$, defined by $\eta_U^{-1}(h) = h \circ \phi^{-1}$.

For sheaves $\mathcal{F}, \mathcal{F}'$ on $\mathbb{C}$, together with the isomorphism $\eta : \mathcal{F} \to \mathcal{F}'$, we define the isomorphism $g_*\eta : g_*\mathcal{F} \to g_*\mathcal{F}'$ by $(g_*\eta)_U = \eta_{g^{-1}(U)}$.

Thus $\underline{\mathbb{Q}} \cong \phi_*\underline{\mathbb{Q}}$ implies $g_*\phi_*\underline{\mathbb{Q}} \cong g_*\underline{\mathbb{Q}}$ and then $f_*\underline{\mathbb{Q}} \cong g_*\underline{\mathbb{Q}}$, as desired. ∎

## 2.2 Critical Values

**Definition 2.2.1.** The *critical values* of a complex polynomial $f(x)$ are $S = \{f(\alpha) | f'(\alpha) = 0\}$, from [1].

We can call $\{\alpha | f'(\alpha) = 0\}$ the set of *critical points*. We can also view $S$ as the roots of $\mathrm{Disc}(f(x) - c)$, viewed as a polynomial in $c$, where 'Disc' is the discriminant.

Finding a polynomial with a given set of critical values is computationally difficult, as seen in 4.1.3.

A polynomial of degree $n$ typically has $n - 1$ critical values, but we can have fewer due to multiplicity. This multiplicity arises either since the derivative $f'(x)$ has roots appearing multiple times, or we can have $\alpha \neq \beta$, $f'(\alpha) = f'(\beta) = 0$ and $f(\alpha) = f(\beta)$. We will see later that this difference is important.

## 2.3 Monodromy Actions

Much of the following on monodromy is found in Chapter 7 of [10].

Consider a complex polynomial $f(x)$ with set $S$ of critical values. Then the fundamental group $\pi_1(\mathbb{C} \backslash S)$ is isomorphic to $F_{|S|}$, the free group on $|S|$ generators, which correspond to the simple loops around the individual critical values. *Simple* loops are defined in Appendix B.1 of [5].

A loop $\gamma : [0, 1] \to \mathbb{C} \backslash S$, can be lifted to a unique path in $\mathbb{C} \backslash f^{-1}(S)$ based at $x \in f^{-1}(c_0)$, where $c_0$ is the basepoint of the loop. Call this unique path $\tilde{\gamma}_x$. Define $\gamma \cdot x := \tilde{\gamma}_x(1)$, which also lies in $f^{-1}(c_0)$.

This defines the *monodromy action* of $\pi_1(\mathbb{C} \backslash S, c_0)$ on $f^{-1}(c_0)$, which we can also think of as a permutation representation $\sigma : \pi_1(\mathbb{C} \backslash S, c_0) \to \mathrm{Sym}(f^{-1}(c_0)) \cong S_n$. The monodromy action is unaffected, up to conjugation in $S_n$, by choice of base point $c_0$ in $\mathbb{C} \backslash S$. By taking $c_0$ to be a large real number $R$, the roots of $f(x) - R$ are approximately $R^{1/n} e^{2\pi i \frac{k}{n}}$, with $k = 1, 2, ..., n$. Thus, if needed, this gives a standard labelling of the roots. This idea of a large real number was given in person by Jossen, and is also seen in Example 2.6.5 of [3].

**Definition 2.3.1.** From [9], $\sigma(\pi_1)$, the image of the fundamental group in $S_n$ under the monodromy action, is called the *monodromy group* $G$. We may write $G_f$ for the monodromy group of polynomial $f$.

Hence, for a basepoint $c_0$ away from the critical values of complex polynomial $f$, $f^{-1}(c_0)$ is a $G_f-$set.

**Definition 2.3.2.** Let $G$ be a group. $G-$sets $T$ and $T'$ are *isomorphic* if there exists a bijection $\beta : T \to T'$ respecting the group actions. That is, $\beta(g \cdot t) = g \cdot \beta(t)$ for all $g \in G$ and for all $t \in T$.

## 2.4 Action Examples

**Example 2.4.1.** Only one critical value

Let the critical value be $s$. The loop around $s$ induces a $n-$cycle in $S_n$, so $G \cong C_n$, the cyclic group of order $n$. By 3.2.2, the cycle-type of $\sigma(\gamma_s)$ is given by the factorisation of $f(x) - s$, thus, up to mulitiplication by a constant, $f(x) - s = (x - \alpha)^n$, and there is only one critical point $\alpha$. Thus $f(x) = (x - \alpha)^n + s$. Hence showing that when $f$ has one critical value, the converse is true.

**Example 2.4.2.** $f(x) = x^3 - x = x(x+1)(x-1)$

$f'(x) = 3x^2 - 1$ has roots $\pm\frac{1}{\sqrt{3}}$ so the critical values are $\mp\frac{2}{3\sqrt{3}}$.

Take base point $c_0 = \frac{4}{3\sqrt{3}}$, and define the loop $\gamma : [0, 1] \to \mathbb{C} \backslash S$ by $\gamma(t) = \frac{2}{3\sqrt{3}}(1 + e^{2\pi i t})$. This loop $\gamma$ is homotopic to the simple loop around $+\frac{2}{3\sqrt{3}}$. The roots of $f(x) - c_0$ are approximately real multiples of the third roots of unity. Label the root with argument $\theta = 0$ as 1, $\theta = \frac{2\pi}{3}$ as 2 and $\theta = \frac{4\pi}{3}$ as 3. The loop $\gamma$ induces the permutation $(23)$. The other simple loop induces $(12)$.

**Example 2.4.3.** $f(x) = \frac{x^n}{n} - \frac{x^{n-1}}{n-1}$

$f'(x) = x^{n-1} - x^{n-2} = x^{n-2}(x - 1)$ has two critical points, 0 and 1, and then two critical values, 0 and $-\frac{1}{n(n-1)}$. $f(x) - f(0) = x^{n-1}(\frac{x}{n} - \frac{1}{n-1})$ so $\sigma(\gamma_0))$ is a $n-1-$cycle. This can also be seen from the factorisation of $f'(x)$, which also shows us that $\sigma(\gamma_{-\frac{1}{n(n-1)}})$ is a transposition.

One of the numbers transposed by $\sigma(\gamma_{-\frac{1}{n(n-1)}})$ does not appear in the $n-1-$cycle, otherwise the group generated by these two loops would not be transitive, contradicting that the loop around both critical values gives a $n-$cycle. So we can conjugate the transposition repeatedly by the $n-1-$cycle to get all transpositions of the form, say, $(1x)$. Then $G_f = S_n$.

**Example 2.4.4.** Chebyshev polynomials of the first kind

The Chebyshev polynomials of the first kind are defined by $T_n(\cos\theta) = \cos(n\theta)$, and the Chebyshev polynomials of the second kind are defined by $U_n(\cos\theta)\sin\theta = \sin((n+1)\theta)$. $T_n'(x) = nU_{n-1}(x)$, so the critical points of $T_n$ are the roots of $U_{n-1}$, which are $\cos(\frac{k\pi}{n})$ for $k = 1, ..., n-1$. Then the critical values are $\cos(n\frac{k\pi}{n}) = \pm 1$.

By theory we develop later, $\sigma(\gamma_{-1})$ will have cycle-type $2^{\lceil \frac{n-1}{2} \rceil}$ and $\sigma(\gamma_{+1})$ will have cycle-type $2^{\lfloor \frac{n-1}{2} \rfloor}$. Thus both permutations induced by the simple loops are involutions. If $n$ is odd, we can write $\sigma(\gamma_{-1})$ as $(12)(34)...(n-2\ n-1)$ and $\sigma(\gamma_{+1})$ as $(23)(45)...(n-1\ n)$, up to relabelling. These generate the dihedral group on an $n-$gon. The dihedral group is still generated when $n$ is even. Hence $G_{T_n} \cong D_n$.

## 2.5 Monodromy Representations

We can then form the *monodromy representation* $\rho : \pi_1(\mathbb{C} \backslash S) \to GL_n(\mathbb{Q})$ by sending the induced permutation $\sigma(\gamma)$ of roots to the corresponding permutation matrix. We can assign the elements of $f^{-1}(c_0)$ to the standard basis vectors of $\mathbb{Q}^n$, which helps us view the linear action of $\pi_1(\mathbb{C} \backslash S)$ on $\mathbb{Q}^n$.

To see an isomorphism of monodromy representations, we only need to consider the generators, that is, the matrices induced by the simple loops.

**Definition 2.5.1.** Two representations $\rho_1 : G \to GL(V)$ and $\rho_2 : G \to GL(W)$ are *isomorphic* if there exists an isomorphism of vector spaces $\phi : V \to W$ which respects the representations. That is, $\phi \circ \rho_1(g) = \rho_2(g) \circ \phi$ for every $g \in G$, noting that $\rho_1(g)$ and $\rho_2(g)$ are isomorphisms of $V$ and $W$ respectively as vector spaces.

In our case, $V$ and $W$ are both isomorphic to $\mathbb{Q}^n$, so $\phi$ can itself be viewed as a matrix in $GL_n(\mathbb{Q})$. We are interested in whether the two representations

$$\begin{aligned} \rho_f &: \pi_1(\mathbb{C} \backslash S(f), c_0) \to GL_n(\mathbb{Q}) \\ \rho_g &: \pi_1(\mathbb{C} \backslash S(g), c_0) \to GL_n(\mathbb{Q}) \end{aligned}$$

are isomorphic. These are representations of the same group.

Let $\pi_1 = \pi_1(\mathbb{C} \backslash S(f), c_0) = \pi_1(\mathbb{C} \backslash S(g), c_0)$. We are looking for a matrix $A \in GL_n(\mathbb{Q})$ such that, for all $\gamma \in \pi_1$, $A\rho_f(\gamma) = \rho_g(\gamma)A$. Note that $\rho_f$ and $\rho_g$ are group homomorphisms, so we only need to check that this holds for generators of $\pi_1$, which are the simple loops.

To clarify, we need $A \in GL_n(\mathbb{Q})$ such that for all $s \in S$,

$$\rho_g(\gamma_s) = A\rho_f(\gamma_s)A^{-1}.$$

The previous theory allows us to link sheaves, critical values and monodromy representations by the following.

**Proposition 2.5.2.** *Complex polynomials $f$ and $g$ have the same critical values and isomorphic monodromy representations if and only if $f_*\underline{\mathbb{Q}} \cong g_*\underline{\mathbb{Q}}$.*

*Proof.* Let $X$ be a topological space, $x$ a point in $X$ and $R$ a ring. In [11], Theorem 2.5.15, Szamuely states that the category of locally constant sheaves of $R-$modules on $X$ is equivalent to the category of left modules over the group ring $R[\pi_1(X, x)]$. This is done by sending a sheaf $\mathcal{F}$ to the stalk at $x$, $\mathcal{F}_x$. We take $R = \mathbb{Q}$. We also only consider finite dimensional vector spaces.

Categories $\mathscr{A}$ and $\mathscr{B}$ are *equivalent* if there exists functors $F : \mathscr{A} \to \mathscr{B}$ and $G : \mathscr{B} \to \mathscr{A}$ such that

$$\begin{aligned} \eta &: 1_{\mathscr{A}} \to G \circ F \\ \varepsilon &: F \circ G \to 1_{\mathscr{B}} \end{aligned}$$

are natural isomorphisms, from $\mathscr{A}$ to $\mathscr{A}$ and $\mathscr{B}$ to $\mathscr{B}$ respectively. A *natural isomorphism* between functors from $\mathcal{A}$ to $\mathscr{B}$ is an isomorphism in the functor category $[\mathscr{A}, \mathscr{B}]$. The objects in $[\mathscr{A}, \mathscr{B}]$ are functors from $\mathscr{A}$ to $\mathscr{B}$, and the morphisms are natural transformations between them.

For functors $F$ and $G$ from $\mathscr{A}$ to $\mathscr{B}$, a *natural transformation* $\alpha : F \to G$ is a family of maps $(\alpha_A : F(A) \to G(A))_{A \in \mathscr{A}}$ in $\mathscr{B}$ such that for every morphism $f : A \to A'$ in $\mathscr{A}$, the square

$$\begin{CD} F(A) @>{F(f)}>> F(A') \\ @V{\alpha_A}VV @VV{\alpha_{A'}}V \\ G(A) @>{G(f)}>> G(A') \end{CD}$$

commutes. This category theory is taken from [8].

Since the category of locally constant sheaves of $\mathbb{Q}-$vector spaces on $\mathbb{C}$ is equivalent to the category of left modules over the group ring $\mathbb{Q}[\pi_1(\mathbb{C}, x)]$, two locally constant sheaves $f_*\underline{\mathbb{Q}}$ and $g_*\underline{\mathbb{Q}}$ are isomorphic if and only if the corresponding group rings are, which says that $f$ and $g$ have the same critical values and isomorphic monodromy representations. ∎

Thus we have shown the claim from the introduction, that polynomials $f$ and $g$ have isomorphic direct image sheaves $f_*\underline{\mathbb{Q}}$ and $g_*\underline{\mathbb{Q}}$ if and only if they have the same critical values and isomorphic monodromy representations. This goes some of the way to translating our problem into one that is easier to manage. The following is seen at the beginning of 7.3 in [10].

**Proposition 2.5.3.** *Let $G$ be the common monodromy group of polynomials $f$ and $g$ and let $c_0$ be a point in $\mathbb{C}$ outside their common branch points. Then $f$ and $g$ are linearly equivalent if and only if $f^{-1}(c_0)$ and $g^{-1}(c_0)$ are isomorphic as $G-$sets.*

Before we prove this, we need to develop some theory, which we do in the next section 3. We remark that this further puts our problem in the more familiar langauge of group theory, linear algebra and representation theory. We are looking for two permutation representations of a monodromy group which are not permutation equivalent, but are equivalent as representations.

Let $G$ be a group. We have the category of $G-$sets, where the morphisms $\mathrm{Hom}(T, T')$ are functions $\beta : T \to T'$ respecting the group action. We also have the category of $G-$representations over $\mathbb{Q}$, where the morphisms $\mathrm{Hom}(V, W)$ are linear maps respecting the representations. A functor $F : \mathcal{C} \to \mathcal{D}$ is *conservative* if $F(f)$ being an isomorphism in $\mathcal{D}$ implies that $f$ is an isomorphism in $\mathcal{C}$. We can find equivalent permutation representations of a group which are not permutation equivalent because the functor from $G-$sets to $G-$representations is *not* conservative. This functor property was given by Jossen in person.

# 3 Hurwitz Spaces

## 3.1 The Riemann Existence Theorem

The following is seen in Chapter 4 of [10]. A complex polynomial $\mathbb{C} \to \mathbb{C}$ is an example of a more general Hurwitz cover. Let $f : X \to Y$ be a non-constant degree $n$ holomorphic map between Riemann surfaces $X$ and $Y$. A Riemann surface is a one-dimensional compact complex manifold.

**Definition 3.1.1.** $f$ is *holomorphic* at $x \in X$ if there exists a choice of charts $\phi_x, \phi_{f(x)}$ such that $F := \phi_{f(x)} \circ f \circ \phi_x^{-1}$ is holomorphic at $\phi_x(x)$. $F$ is called a *local expression* for $f$.

**Definition 3.1.2.** For any $x \in X$, there exists a choice of charts $\phi_x, \phi_{f(x)}$ such that $F(z) = z^{k_x}$ for some $k_x \in \mathbb{Z}_{\geq 1}$, which we call the *ramification index*. If $k_x = 1$, then $f$ is *unramified* at $x$, otherwise $x$ is a *ramification point* and $f(x)$ is a *branch point*. We let $\nu_x := k_x - 1$, which we call the *differential length* of $f$ at $x$.

In our context, ramification points are critical points and branch points are critical values. For $y_0, y_1 \in Y$ which are not branch points, $|f^{-1}(y_0)| = |f^{-1}(y_1)| = n$, and we call $n$ the degree of $f$.

A Riemann surface $X$ is characterised by its genus $g(X)$, a non-negative integer, referring to the number of holes in the surface. For example, the Riemann surface of genus one is the torus with one hole. The Riemann surface of genus zero is the Riemann sphere, $\mathbb{P}^1\mathbb{C}$, which we can think of as the complex plane $\mathbb{C}$ with a point at infinity added. We have the following condition on Hurwitz covers $f$. It is Theorem 4.4.1 from [10].

**Theorem 3.1.3** (Hurwitz Genus Formula). *Let $f : X \to Y$ be a Hurwitz cover of degree $n$. Then the following holds*

$$2g(X) - 2 = n(2g(Y) - 2) + \sum_{x \in X} \nu_x.$$

This is a necessary condition on the ramification indices of our polynomials. Remarkably, it turns out that it is sufficient for existence of a Hurwitz cover. From Theorem 6.2.2 of [10].

**Theorem 3.1.4** (Riemann Existence Theorem). *Let $X$ and $Y$ be Riemann surfaces and let $k_x$ be ramification indices. If the Hurwitz Genus Formula holds, then there exists a Hurwitz cover $f : X \to Y$ achieving the ramification indices $k_x$.*

Since we want $g(X) = g(Y) = 0$, 3.1.3 becomes

$$\sum_{x \in X} \nu_x = 2(n-1).$$

As we consider Hurwitz covers $f : \mathbb{P}^1\mathbb{C} \to \mathbb{P}^1\mathbb{C}$, these are not just polynomials but rational maps. Such a rational map $f$ is in fact a polynomial if and only if $f^{-1}(\infty) = \{\infty\}$. This is the same as saying that $\nu_\infty = n - 1$, so that we obtain

$$\sum_{z \in \mathbb{C}} \nu_z = n - 1.$$

The information about ramification indices is encoded by the ramification profiles of the branch points. We will show that the ramification profile of a branch point $s$ is the same as the factorisation type of $f(x) - s$, and the factorisation type of $f(x) - s$ is the same as cycle-type of the permutation of $f^{-1}(c_0)$ induced by the simple loop around $s$. This translates the sum of differential lengths above into the following identity on the cycle-types of the permutations induced by the simple loops, seen in [9].

**Lemma 3.1.5.** *Let $G$ be a permutation group acting on $n$ elements. $G$ is a monodromy group of a map $f : \mathbb{P}^1\mathbb{C} \to \mathbb{P}^1\mathbb{C}$ if it is generated by $\sigma_1$, $\sigma_2$, ..., $\sigma_s$ ($\sigma_i \neq id$) such that $\sigma_1\sigma_2...\sigma_s$ is an $n-$cycle and $\sum_{i=1}^{s} ind(\sigma_i) = n - 1$.*

A proof of this can be seen in Lemma 5 of [4].

## 3.2 Proving 3.1.5

Along with proving 3.1.5, relating the factorisation type of $f(x) - s$ to the monodromy permutation representation shows us how to compute a polynomial with given monodromy and critical values. 3.1.5 uses the term 'index', labelled $\mathrm{ind}(\sigma)$, for permutations. The index of $\sigma$ is '$n-$ the number of orbits of $< \sigma >$'. When we write $\sigma$ as a product of disjoint cycles, the index is '$n-$ the number of cycles'.

The relations between ramification profiles, factorisation types and cycle-types are covered in 7.1 of [10].

**Proposition 3.2.1.** *The ramification profile of branch point $s$ is the same as the factorisation of $f(x) - s$.*

*Proof.* It suffices to show that the ramification index at $\alpha$ is equal to the power of $x - \alpha$ in the factorisation of $f(x) - f(\alpha)$.

Define, temporarily, $F := \phi_0 \circ (f - f(\alpha)) \circ \phi_\alpha^{-1}$ and choose the charts $\phi_\alpha$ and $\phi_0$ so that $V_0$ is an open disc around zero. In $V_\alpha$, $F$ has a zero of weight $k_\alpha$ at $\alpha$. But the weight of this zero is precisely the power of $x - \alpha$ dividing $f(x) - f(\alpha)$. ∎

**Proposition 3.2.2.** *For a critical value $s$, the factorisation of $f(x) - s$ gives the cycle-type of the permutation $\sigma(\gamma_s)$, where $\gamma_s$ is the simple loop around $s$.*

For example, if $f(x) - s = (x - \alpha_1)^3(x - \alpha_2)^2(x - \alpha_3)^2$, then $\sigma(\gamma_s)$ would have cycle-type $2^2 3^1$.

*Proof.* We want to relate factorisation of $f(x) - f(\alpha)$ to the cycle-type of the induced permutation via the ramification profile of $s = f(\alpha)$. If $f^{-1}(s) = \{x_1, x_2, ..., x_m\}$, then let the partition of $n$, $\{k_{x_1}, k_{x_2}, ..., k_{x_m}\}$ be the ramification profile of $s$. Via the manifold structure of $X$ and $Y$, and by the definition of ramification index, there exists charts $\phi_{x_i} : U_{x_i} \to V_{x_i} \subseteq \mathbb{C}$ and $\phi_s : U_s \to V_s \subseteq \mathbb{C}$, where $U_{x_i}$ is an open neighbourhood of $x_i$ and $U_s$ is an open neighbourhood of $s$, such that $F := \phi_s \circ f \circ \phi_{x_i}^{-1}$, the local expression for $f$, is of the form $F(z) = z^{k_{x_i}}$.

A loop $\gamma$ in $Y = \mathbb{C} \backslash S$, where $S$ is the set of branch points, based at $c_0$, lifts to a path $\tilde{\gamma}_x$ based at $x \in f^{-1}(c_0)$. Say $\gamma$ is a loop around $s = f(\alpha)$, and take $c_0$ to be 'close' to $s$, so that $x$ and $\alpha$ are 'close'. The loop $\gamma$ in $Y$ around $f(\alpha)$ gives just $\frac{1}{k_\alpha}$ of a loop upstairs in $X$ around $\alpha$.

Looking at the manifold structure, instead of considering the simple loop $\gamma$ in $Y$, we can consider the loop $\phi_s(\gamma)$ in $V_s$, which lifts to a path $\phi_\alpha(\tilde{\gamma}_x)$ in $V_\alpha$ based at $\phi_\alpha(x)$. Note that just as $\gamma = f \circ \tilde{\gamma}_x$, we have $\phi_s(\gamma) = F \circ \phi_\alpha(\tilde{\gamma}_x)$. By suitable deformation of the loop $\gamma$ in $Y$ and by choosing the appropriate charts, we can assume that $V_\alpha$ and $V_s$ are open discs around the origin and $\phi_s(\gamma)(t) := \phi_s(c_0)e^{2\pi i t}$ for $t \in [0, 1]$.

This means $\phi_\alpha(\tilde{\gamma}_x)(t) = \phi_\alpha(x)e^{2\pi i \frac{t}{k_x}}$, giving a $k_x-$cycle in the roots. Similarly we obtain a $k_{x_i}-$cycle in $f^{-1}(c_0)$ for each $x_i \in f^{-1}(s)$. Since $|f^{-1}(c_0)| = n$ and $\sum_{i=1}^{n} k_{x_i} = n$, the cycle-type of $\sigma(\gamma_s)$ is indeed the ramification profile of $s$. ∎

This is how the two different ways of getting critical value multiplicity matter. If critical point $\alpha$ appears more than once as a root of $f'(x)$, then we get a longer cycle in the permutation induced by the simple loop around critical value $s = f(\alpha)$. If $\alpha \neq \beta$ are both critical points such that $f(\alpha) = f(\beta)$, then we get multiple cycles in the permutation induced by the simple loop around $s$.

We will restate and prove 3.1.5.

**Lemma 3.2.3.** *Let $G$ be a permutation group acting on $n$ elements. $G$ is a monodromy group of a map $f : \mathbb{P}^1\mathbb{C} \to \mathbb{P}^1\mathbb{C}$ if it is generated by $\sigma_1$, $\sigma_2$, ..., $\sigma_s$ ($\sigma_i \neq id$) such that $\sigma_1\sigma_2...\sigma_s$ is an $n-$cycle and $\sum_{i=1}^{s} ind(\sigma_i) = n - 1$.*

*Proof.* By combining the previous two propositions, the ramification profile of a branch point $s$ is the same as the cycle-type of the permutation induced by the simple loop $\gamma_s$ around $s$. That is, if the ramification profile of $s$ is $\{k_{x_1}, ..., k_{x_m}\}$, then $\sigma(\gamma_s)$ is the disjoint product of a $k_{x_1}-$cycle, a $k_{x_2}-$cycle, ..., and a $k_{x_m}-$cycle. Then note that

$$\mathrm{ind}(\sigma(\gamma_s)) = n - m,$$

but since $\sum_{i=1}^{m} k_{x_i} = n$, we have

$$\begin{aligned} \mathrm{ind}(\sigma(\gamma_s)) &= \sum_{i=1}^{m} k_{x_i} - m \\ &= \sum_{i=1}^{m} \nu_{x_i}, \end{aligned}$$

so, using the fact that $\nu_z = 0$ for $z$ not a ramification point,

$$\sum_{i=1}^{s} \mathrm{ind}(\sigma_i) = \sum_{z \in \mathbb{C}} \nu_z,$$

which is $n - 1$, from the Hurwitz Genus Formula. ∎

The following is a proof of 2.5.3, which says that $f^{-1}(c_0)$ and $g^{-1}(c_0)$ are isomorphic as $G-$sets if and only if polynomials $f$ and $g$ are linearly equivalent.

*Proof.* Certainly, if $f$ and $g$ are linearly equivalent, then a bijection $f^{-1}(c_0) \to g^{-1}(c_0)$ exists. Suppose $g = f \circ \phi$, where $\phi(z) = az + b$, for $a \in \mathbb{C}^*$ and $b \in \mathbb{C}$. Then $\phi : g^{-1}(c_0) \to f^{-1}(c_0)$ is a bijection. Consider branch point $s$ and $\gamma$ the simple loop around $s$. Then there exists a unique lift of $\gamma$ to $\tilde{\gamma}_{t'}$. Furthermore, $\phi \circ \tilde{\gamma}_{t'}$ is then a lift of $\phi(t')$, and is in fact the unique lift of $\phi(t')$.

Thus

$$\begin{aligned} \phi(\tilde{\gamma}_{t'}(1)) &= \tilde{\gamma}_{\phi(t')}(1) \\ \phi(\gamma \cdot t') &= \gamma \cdot \phi(t'). \end{aligned}$$

And if a bijection $f^{-1}(c_0) \to g^{-1}(c_0)$ exists, we get the following commutative triangle,

$$\begin{array}{ccccc} X & & \xrightarrow{\qquad\sim\qquad} & & X' \\ & {\scriptstyle f}\searrow & & \swarrow{\scriptstyle g} & \\ & & \mathbb{C} \backslash S & & \end{array}$$

where $f^{-1}(c_0)$ lives in $X$ and $g^{-1}(c_0)$ lives in $X'$. Since $X$ and $X'$ are isomorphic to $\mathbb{P}^1\mathbb{C}$, we have an automorphism of $\mathbb{P}^1\mathbb{C}$, which must be a Möbius transformation. Furthermore $f^{-1}(\infty) = \{\infty\} = g^{-1}(\infty)$, so the bijection also fixes infinity, hence it must be a linear shift. ∎

Recall from 2.5.2 that $\mathbb{Q}^{f^{-1}(c_0)}$ being conjugate to $\mathbb{Q}^{g^{-1}(c_0)}$ in $GL_n(\mathbb{Q})$ means that $f_*\underline{\mathbb{Q}} \cong g_*\underline{\mathbb{Q}}$. We can then see 2.1.9 another way, which says that if $f$ and $g$ are linearly equivalent, then their direct image sheaves are isomorphic. Indeed, if there exists a bijection $\beta : f^{-1}(c_0) \to g^{-1}(c_0)$ respecting the group actions, then arbitrarily label the elements of $f^{-1}(c_0)$ and $g^{-1}(c_0)$ as the integers 1 to $n$. This makes $\beta$ a permutation of $\{1, ..., n\}$. Then the permutation matrix $P^\beta$ conjugates $\mathbb{Q}^{f^{-1}(c_0)}$ to $\mathbb{Q}^{g^{-1}(c_0)}$.

## 3.3 Permutation Matrices

For permutation matrix $P^\pi$ representing permutation $\pi$, we have $P^\pi_{ij} = 1 \Leftrightarrow \pi(i) = j$, with all other entries zero, which is called the column representation. Note that $P^\pi A$ permutes the rows of $A$ like $\pi$ and $AP^\pi$ permutes the columns of $A$ like $\pi^{-1}$.

Define a map $K_{\pi,\tau} : M_{n \times n}(\mathbb{Q}) \to M_{n \times n}(\mathbb{Q})$ by $K_\pi(A) = P^\pi A - AP^\tau$, where $\pi$ and $\tau$ are permutations. We're interested in $\mathrm{Ker}(K_{\pi,\tau})$.

$$\begin{aligned} K_{\pi,\tau}(A)_{ij} &= (P^\pi A - AP^\tau)_{ij} \\ &= (P^\pi A)_{ij} - (AP^\tau)_{ij} \\ &= \sum_{r=1}^{n} P^\pi_{ir} A_{rj} - \sum_{r=1}^{n} A_{ir} P^\tau_{rj} \\ &= A_{\pi(i)j} - A_{i\tau^{-1}}(j). \end{aligned}$$

So for all pairs $(i, j)$, we want $A_{\pi(i)j} = A_{i\tau^{-1}(j)}$. Since $\tau$ is a permutation and we are considering all possible pairs, this is equivalent to

$$A_{ij} = A_{\pi(i)\tau(j)}. \tag{1}$$

Note that we can also think of this as $P^\pi = AP^\tau A^{-1}$.

Let $S = \{s_1, s_2, ..., s_m\}$ be the set of branch points, with corresponding simple loops $\gamma_1, \gamma_2, ..., \gamma_m$. Furthermore, let $\sigma_f(\gamma_i) = \pi_i$ so $\rho_f(\gamma_i) = P^{\pi_i}$ and let $\sigma_g(\gamma_i) = \tau_i$ so $\rho_g(\gamma_i) = P^{\tau_i}$. For each pair $(i, j)$ from $\{1, 2, ..., n\}^2$, and for each $k$ from 1 to $m$, we want

$$A_{ij} = A_{\pi_k(i)\tau_k(j)}$$

to hold. Once it does, we need $A$ to be invertible.

# 4 Counterexamples

Recall the monodromy group $G := \sigma(\pi_1)$. $G$ is a permutation subgroup, in particular $G \leq S_n$. Furthermore, since we always have an $n-$cycle from the loop at infinity, the group is transitive. $G$ is primitive if and only if $f$ is indecomposable. $f$ is *indecomposable* if it cannot be written in the form $f = g \circ h$, where $g$ and $h$ are polynomials of degree strictly less than that of $f$. This fact is referenced in [5].

## 4.1 Primitive Monodromy Groups

We quote a theorem from Section 2.2 of [9].

**Theorem 4.1.1.** *The primitive monodromy group $G$ of a polynomial $f \in \mathbb{C}[x]$ is of the one of the following groups.*

*(i) The cyclic group $C_p$ of type $(p : p)$, for $p$ prime*

*The dihedral group $D_p$ of type $(2, 2 : p)$, for $p$ an odd prime*

*(ii) $PSL_2(11)$ of type $(2, 3 : 11)$*

*$PGL_3(2)$ of types $(2, 3 : 7)$, $(2, 4 : 7)$ and $(2, 2, 2 : 7)$*

*$PGL_3(3)$ of types $(2, 3 : 13)$, $(2, 4 : 13)$, $(2, 6 : 13)$ and $(2, 2, 2 : 13)$*

*$PGL_4(2)$ of types $(2, 4 : 15)$, $(2, 6 : 15)$ and $(2, 2, 2 : 15)$*

*$P\Gamma L_3(4)$ of type $(2, 4 : 21)$*

*$PGL_5(2)$ of type $(2, 4 : 31)$*

*(iii) The alternating group $A_n$ for $n$ odd and the symmetric group $S_n$ for any $n$. Most types give these monodromy groups.*

*The Mathieu group $M_{11}$ of type $(2, 4 : 11)$*

*The Mathieu group $M_{23}$ of type $(2, 4 : 23)$*

*$PGL_2(5)$ of type $(2, 4 : 6)$*

*$PGL_2(7)$ of type $(2, 3 : 8)$*

*$P\Gamma L_2(8)$ of types $(2, 3 : 9)$ and $(3, 3 : 9)$*

*$P\Gamma L_2(9)$ of type $(2, 4 : 10)$.*

We comment that these come in four infinite families, which are the cyclic, dihedral, alternating and symmetric groups, and twelve exceptional groups. We will show that no counterexample exists for the infinite families, implying that there are finitely many types of counterexamples for indecomposable polynomials.

Of note is that four branch points is all we need to guarantee that $G \geq A_n$ and that if we have three branch points, not all of whose monodromy permutations are involutions, then $G \geq A_n$. This is part of the general trend that it is 'difficult' for permutations to generate groups other than the alternating group and the symmetric group. Especially in this case since transitivity is guaranteed and we have a useful condition for primitivity.

Class (i) are those groups which are not doubly transitive. They are subgroups of the affine general linear group $AGL_1(p)$. Class (ii) are precisely those monodromy groups $G$ which have two equivalent permutation representations which are not permutation equivalent, precisely the condition we desire. Class (iii) are doubly transitive groups where any equivalent permutations representations are in fact permutation equivalent.

We will provide proof that the four infinite families of groups do not admit counterexamples, although the paper already tells us this.

**Proposition 4.1.2.** *When $G = C_p$, there is no counterexample.*

*Proof.* See 2.4.1. ∎

**Proposition 4.1.3.** *When $G = D_p$, there is no counterexample.*

*Proof.* Dihedral groups appear from branch cycle description $(2, 2 : p)$. Permutations of order 2 must be products of transpositions. We must have cycle-types $2^{\frac{p-1}{2}}$ and $2^{\frac{p-1}{2}}$. There is then only one isomorphism class of $G-$set, so this cannot be a counterexample for us. ∎

**Proposition 4.1.4.** *When $G = A_n$ or $S_n$, there is no counterexample.*

*Proof.* If $\rho_f$ and $\rho_g$ are isomorphic monodromy representations, then conjugating by $A$ acts as an isomorphism of groups of permutation matrices, $\rho_f(\pi_1) \cong \rho_g(\pi_1)$. If $\rho(\pi_1) \geq A_n$, then these are in fact the same group of permutation matrices, not just isomorphic, so conjugating by $A$ acts as a group automorphism. We can move this back to being just an automorphism of $A_n$ or $S_n$. This automorphism is inner except when $n = 2, 3, 6$.

For $n = 2$, $A_2$ is not possible. $S_2 \cong C_2$, so done by 4.1.2.

For $n = 3$, $A_3 \cong C_3$, done by 4.1.2, and $S_3 \cong D_3$, done by 4.1.3.

The exceptional outer automorphism of $S_6$ swaps cycle-types, which cannot arise from conjugation by a matrix. ∎

**Corollary 4.1.5.** *When $G$ is primitive and not exceptional, there is no counterexample.*

Up to degree 6, the converse is in fact *true*. The fact there are no counterexamples for degrees 1, 2, 3 and 5 follows from corollary 4.1.5. Recall 3.1.5, which says that $\sum_{i=1}^{m} \mathrm{ind}(\sigma_i) = n - 1$. Due to this sum, the list of potential monodromies of degree $n$ can be found by looking at partitions of $n - 1$.

### 4.1.1 Degree Four

By 4.1.5, we only need to check the decomposable case. This can only happen when we partition $4 - 1 = 3$ into three differential lengths of 1, spread across two generators. This corresponds to three $2-$cycles over two generators, hence a transposition and a double transposition.

However, when we have a transposition and a double transposition, there is only one isomorphism class of $G-$sets, so no counterexample exists.

### 4.1.2 Degree Six

**Primitive** Although we already know that the exceptional primitive case, $G = PGL_2(5)$ with type $(2, 4 : 6)$ fails, we can confirm that this is true since there is only one isomorphism class of $G-$set.

The cycle-types must be $4^1$ and $2^2$, since $4^1 2^1$ and $2^1$ generate $S_6$. Without loss of generality, the $4-$cycle is $(1234)$. Then, since the product of the two generators is a $6-$cycle, the double transposition must contain 5 and 6 in its support, but they must be in different transpositions. We can assume one of the transpositions is $(15)$. To generate $PGL_2(5)$, the second transposition must be $(26)$ or $(46)$. Yet these give isomorphic $G-$sets, as claimed.

**Imprimitive** An imprimitive group can only be generated by the following sets of generator cycle-types.

**$4^1$ and $2^2$** We can apply the same argument as to the primitive case with these generator cycle-types. Hence, without loss of generality, the $4-$cycle is $(1234)$ and the double transposition is $(15)(36)$, so there is only one isomorphism class of $G-$set. The block system has three blocks of size 2.

**$3^1$ and $2^3$** We can assume that the triple transposition is $(12)(34)(56)$. The $3-$cycle must have one element from each transposition in its support, otherwise the product of the generators is not a $6-$cycle. This means that there is only one isomorphism class of $G-$set.

**$2^2$, $2^2$ and $2^1$** . There are three isomorphism classes of $G-$set when considering imprimitive groups, with generator representatives as follows. Class A has $(13)(24)$, $(35)(46)$ and $(12)$. Class B has $(13)(24)$, $(35)(46)$ and $(34)$. Class C has $(13)(24)$, $(35)(46)$ and $(56)$.

**$G-$sets not isomorphic as $G-$representations** We first consider Classes A and B. The respective $6-$cycles, i.e. the permutations induced by the simple loop around the point at infinity in $\mathbb{P}^1\mathbb{C}$, are $(146235)$ and $(136245)$. Thus any matrix $A$ conjugating the groups of permutation matrices must be of the following form,

$$A = \begin{pmatrix} a & b & c & d & e & f \\ b & a & d & c & f & e \\ f & e & b & a & c & d \\ e & f & a & b & d & c \\ c & d & f & e & a & b \\ d & c & e & f & b & a \end{pmatrix}.$$

$\pi = (12)$ and $\tau = (34)$ give $a = b$ and $e = f$. $\pi = (13)(24) = \tau$ then give $c = d = e = f$, making the matrix of the form,

$$A = \begin{pmatrix} a & a & c & c & c & c \\ a & a & c & c & c & c \\ c & c & a & a & c & c \\ c & c & a & a & c & c \\ c & c & c & c & a & a \\ c & c & c & c & a & a \end{pmatrix},$$

which cannot be invertible. Then in classes A and C, the $6-$cycles give

$$A = \begin{pmatrix} a & b & c & d & e & f \\ b & a & d & c & f & e \\ e & f & b & a & d & c \\ f & e & a & b & c & d \\ c & d & e & f & b & a \\ d & c & f & e & a & b \end{pmatrix},$$

$\pi = (12)$ and $\tau = (56)$ give $a = b$, $c = d$, then $\pi = (13)(24) = \tau$ give $c = d = e = f$, so the matrix becomes the same as the previous case, which cannot be invertible. Finally, for classes B and C, the $6-$cycles force

$$A = \begin{pmatrix} a & b & c & d & e & f \\ b & a & d & c & f & e \\ f & e & a & b & c & d \\ e & f & b & a & d & c \\ c & d & f & e & b & a \\ d & c & e & f & a & b \end{pmatrix},$$

where $\pi = (34)$, $\tau = (56)$ force $a = b$ and $e = f$, $\pi = (13)(24) = \tau$ force $c = d = e = f$ and the matrix becomes the same as the previous two cases, which cannot be invertible.

**$2^3$, $2^1$ and $2^1$** The only way an imprimitive group is generated with the product of the generators being a $6-$cycle is a preserved block system consisting of two blocks of size 3. That is, three blocks of size 2 does not work. There are two isomorphism classes of $G-$set. Class A has $(14)(25)(36)$, $(12)$ and $(56)$. Class B has $(14)(25)(36)$, $(12)$ and $(23)$.

**$G-$sets not isomorphic as monodromy representations** The $6-$cycles for classes A and B are, respectively, $(152634)$ and $(153624)$. This restriction gives

$$A = \begin{pmatrix} a & b & c & d & e & f \\ b & c & a & f & d & e \\ c & a & b & e & f & d \\ e & d & f & a & c & b \\ d & f & e & b & a & c \\ f & e & d & c & b & a \end{pmatrix},$$

but then $\pi = (12) = \tau$ forces $1 = 3$ and $4 = 5 = 6$, whereas $\pi = (23)$ and $\tau = (56)$ means $1 = 2 = 3$, so we get

$$A = \begin{pmatrix} a & a & a & d & d & d \\ a & a & a & d & d & d \\ a & a & a & d & d & d \\ d & d & d & a & a & a \\ d & d & d & a & a & a \\ d & d & d & a & a & a \end{pmatrix},$$

which cannot be invertible.

**$2^2$ and $2^3$** Once you have that their product is a $6-$cycle, there is only one isomorphism class of $G-$*set*. Indeed, we can assume that the triple transposition is $(12)(34)(56)$. Neither of the transpositions appearing in the double transposition can be the same as in the triple transposition. Without loss of generality, one of them is $(13)$. The second transposition in the double transposition must include exactly one of 5 and 6, say 5. Then, generator sets $\{(12)(34)(56), (13)(25)\}$ and $\{(12)(34)(56), (13)(45)\}$ give isomorphic $G-$sets, as claimed.

### 4.1.3 Degree Seven

Since 7 is prime, transitive groups are automatically primitive. We only need to check the exceptional cases from 4.1.1.

**First counterexample $(2, 3 : 7)$** To generate $PGL_3(2)$, the generator cycle-types must be $2^2$ and $3^2$. Without loss of generality, the double $3-$cycle is $(123)(456)$. The double transposition needs 7 in its support. The choice of the other transposition in the double transposition is arbitrary, so we say $(14)$. We then get two $G-$sets up to isomorphism, as follows:

Either $\sigma(\gamma_{s_1}) = (123)(456)$, $\sigma(\gamma_{s_2}) = (14)(27)$ and their product is a $7-$cycle, as desired, $(1564273)$.

Or $\sigma(\gamma_{s_1}) = (123)(456)$, $\sigma(\gamma_{s_2}) = (14)(37)$ and their product is a $7-$cycle, as desired, $(1564237)$.

It is easy to see that these two are not isomorphic as $G-$sets. Indeed, any permutation of $\{1, 2, ..., 7\}$ would need to fix 7 to fix $(123)(456)$. Since $(14)(27)$ needs to be sent to $(14)(37)$, this forces 2 being sent to 3, and $\{1, 4\}$ being sent to $\{1, 4\}$. However, we cannot have $(123)(456)$ sent to itself, since $\{1, 2, 3\}$ is fixed, but 2 is sent to 3.

Recall from 1 that we are looking for a matrix $A$ satisfying

$$A_{ij} = A_{\pi(i)\tau(j)},$$

for $\pi = (123)(456) = \tau$ and for $\pi = (14)(27)$, $\tau = (14)(37)$. These are the only two we need to check. Alternatively, we can work with the $7-$cycles. That is, $\pi = (1564273)$ and $\tau = (1564237)$. The $7-$cycles give us

$$A = \begin{pmatrix} a & b & c & d & e & f & g \\ d & a & e & g & b & c & f \\ e & c & g & b & f & d & a \\ b & e & f & a & c & g & d \\ g & d & b & f & a & e & c \\ c & f & d & e & g & a & b \\ f & g & a & c & d & b & e \end{pmatrix}.$$

The permutations $\pi = (14)(27)$, $\tau = (14)(37)$ equate some of the variables. In particular, $a = f = g$ and $b = c = d = e$ and nothing else. So

$$A = \begin{pmatrix} a & b & b & b & b & a & a \\ b & a & b & a & b & b & a \\ b & b & a & b & a & b & a \\ b & b & a & a & b & a & b \\ a & b & b & a & a & b & b \\ b & a & b & b & a & a & b \\ a & a & a & b & b & b & b \end{pmatrix}.$$

We then need $A$ invertible. There are many choices that work, the simplest are $a = 1$, $b = 0$ and $a = 0$, $b = 1$.

**Search for explicit polynomial counterexamples** Suppose we let the critical values be 0 and 1. Then $f'(x) = 7(x - \alpha)^2(x - \beta)^2(x - \gamma)(x - \delta)$ where $f(\alpha) = f(\beta) = 0$, $f(\gamma) = f(\delta) = 1$ and $\alpha \neq \beta$, $\gamma \neq \delta$. Then

$$\begin{aligned} f(x) = x^7 &- \frac{7}{3}(\alpha + \beta + \gamma + \delta)x^6 \\ &+ \frac{7}{5}[\gamma\delta + 4(\alpha + \beta)(\gamma + \delta) + \alpha^2 + 4\alpha\beta + \beta^2]x^5 \\ &- \frac{7}{2}[(\alpha + \beta)(\alpha\beta + \gamma\delta) + (\gamma + \delta)(\alpha^2 + 4\alpha\beta + \beta^2)]x^4 \\ &+ \frac{7}{3}[\gamma\delta(\alpha^2 + 4\alpha\beta + \beta^2) + 4\alpha\beta(\alpha + \beta)(\gamma + \delta) + \alpha^2\beta^2]x^3 \\ &- 7[\alpha\beta\gamma\delta(\alpha + \beta) + \alpha^2\beta^2(\gamma + \delta)]x^2 + 7\alpha^2\beta^2\gamma\delta x. \end{aligned}$$

So

$$\begin{aligned} f(\alpha) = &\frac{1}{15}\alpha^7 - \frac{7}{30}(\beta + \gamma + \delta)\alpha^6 + \frac{7}{30}(\beta^2 + 4\beta(\gamma + \delta) + \gamma\delta)\alpha^5 + \\ &- \frac{7}{6}(\beta\gamma\delta + \beta^2(\gamma + \delta))\alpha^4 + \frac{7}{3}\beta^2\gamma\delta\alpha^3, \end{aligned} \tag{2}$$

and similarly

$$\begin{aligned} f(\beta) = &\frac{1}{15}\beta^7 - \frac{7}{30}(\alpha + \gamma + \delta)\beta^6 + \frac{7}{30}(\alpha^2 + 4\alpha(\gamma + \delta) + \gamma\delta)\beta^5 + \\ &- \frac{7}{6}(\alpha\gamma\delta + \alpha^2(\gamma + \delta))\beta^4 + \frac{7}{3}\alpha^2\gamma\delta\beta^3. \end{aligned} \tag{3}$$

However,

$$\begin{aligned} f(\gamma) = &-\frac{4}{3}\gamma^7 + \frac{7}{15}(7\alpha + 7\beta + 8\delta)\gamma^6 - \frac{21}{10}(\alpha^2 + 4\alpha\beta + \beta^2 - \delta(\alpha + \beta))\gamma^5 \\ &+ \frac{7}{6}(5\alpha\beta(\alpha + \beta) - \delta(\alpha^2 + 4\alpha\beta + \beta^2))\gamma^4 + \frac{7}{3}\alpha\beta(\delta(\alpha + \beta) - 2\alpha\beta)\gamma^3, \end{aligned} \tag{4}$$

and so

$$\begin{aligned} f(\delta) = &-\frac{4}{3}\delta^7 + \frac{7}{15}(7\alpha + 7\beta + 8\gamma)\delta^6 - \frac{21}{10}(\alpha^2 + 4\alpha\beta + \beta^2 - \gamma(\alpha + \beta))\delta^5 \\ &+ \frac{7}{6}(5\alpha\beta(\alpha + \beta) - \gamma(\alpha^2 + 4\alpha\beta + \beta^2))\delta^4 + \frac{7}{3}\alpha\beta(\gamma(\alpha + \beta) - 2\alpha\beta)\delta^3. \end{aligned} \tag{5}$$

There are three cases to consider, although the first two are symmetric.

**Case 1 $\alpha = 0 \neq \beta$** We get a lot of simplification. First of all by substituting $\alpha = 0$ everywhere, secondly by dividing by $\beta^5$. Equation 3 becomes

$$\frac{1}{15}\beta^2 - \frac{7}{30}(\gamma + \delta)\beta + \frac{7}{30}\gamma\delta = 0,$$

or

$$\beta^2 - \frac{7}{2}(\gamma + \delta)\beta + \frac{7}{2}\gamma\delta = 0. \tag{6}$$

Equations 4 and 5 become

$$\begin{aligned} -\frac{4}{3}\gamma^7 + \frac{7}{15}(7\beta + 8\delta)\gamma^6 - \frac{21}{10}\beta(\beta - 4\delta)\gamma^5 - \frac{7}{6}\beta^2\delta\gamma^4 &= 1, \\ -\frac{4}{3}\delta^7 + \frac{7}{15}(7\beta + 8\gamma)\delta^6 - \frac{21}{10}\beta(\beta - 4\gamma)\delta^5 - \frac{7}{6}\beta^2\gamma\delta^4 &= 1. \end{aligned}$$

We subtract these two equations from each other, giving

$$\begin{aligned} &\frac{4}{3}(\gamma^7 - \delta^7) - \frac{49}{15}\beta(\gamma^6 - \delta^6) - \frac{56}{15}(\delta\gamma^6 - \gamma\delta^6) \\ &+ \frac{21}{10}\beta^2(\gamma^5 - \delta^5) - \frac{42}{5}\beta(\delta\gamma^5 - \gamma\delta^5) + \frac{7}{6}\beta^2\gamma\delta(\gamma^3 - \delta^3) = 0, \end{aligned}$$

or, with a lot of simplification, noting that we can divide by $\gamma - \delta$ since $\gamma \neq \delta$,

$$\begin{aligned} &[63\gamma^4 + 98(\gamma^3\delta + \gamma^2\delta^2 + \gamma\delta^3) + 63\delta^4]\beta^2 \\ &- [98\gamma^5 + 350(\gamma^4\delta + \gamma^3\delta^2 + \gamma^2\delta^3 + \gamma\delta^4) + 98\delta^5]\beta \\ &+ [40\gamma^6 - 72(\gamma^5\delta + \gamma^4\delta^2 + \gamma^3\delta^3 + \gamma^2\delta^4 + \gamma\delta^5) + 40\delta^6] = 0. \end{aligned} \tag{7}$$

The next step would be to compare this to the other quadratic we have in $\beta$, equation 6. Explicitly, multiply 6 by the coefficient of $\beta^2$ in 7. By subtracting one from the other, we would get an equation of the form $p(\gamma, \delta)\beta + q(\gamma, \delta) = 0$, where $p$ is a homogeneous polynomial of degree 5 and $q$ is a homogeneous polynomial of degree 6. Define $r := \frac{\delta}{\gamma}$, so that $\beta = -\gamma\frac{q(r)}{p(r)}$, where $p$ is a degree 5 polynomial and $q$ is a degree 6 polynomial. Note that we can do this since because $\alpha = 0$, $\gamma \neq 0$.

We could then rearrange to get $\beta = -\frac{q(\gamma, \delta)}{p(\gamma, \delta)}$ and substitute this back into 6. This becomes

$$\frac{(q(r))^2}{(p(r))^2} - \frac{7}{2}(1 + r)\frac{q(r)}{p(r)} + \frac{7}{2} = 0.$$

Once we clear the denominators, this becomes a polynomial of degree 12 in $r$, which, in general, is not solvable by radicals.

**Case 2 $\alpha \neq 0 = \beta$** This case would give the same polynomials as above.

**Case 3 $\alpha \neq 0 \neq \beta$** We ignore this case since it is unlikely to be fruitful in finding polynomials explicitly.

**Second counterexample $(2, 4 : 7)$** To generate $G := PGL_3(2)$, the generator cycle-types must be $2^2$ and $4^1 2^1$.

The generator sets $\{(1234)(56), (16)(27)\}$ and $\{(1234)(56), (16)(47)\}$ are not isomorphic as $G-$sets, but they are isomorphic as $G-$representations. The groups are conjugate in $GL_7(\mathbb{Q})$ by

$$A = \begin{pmatrix} a & a & c & c & a & c & a \\ c & a & a & c & c & a & a \\ c & c & a & a & a & c & a \\ a & c & c & a & c & a & a \\ a & c & a & c & a & a & c \\ c & a & c & a & a & a & c \\ a & a & a & a & c & c & c \end{pmatrix}.$$

Many values work. For example, take $a = 1$, $c = 0$ or $a = 0$, $c = 1$.

To see that they are not isomorphic as $G-$sets, note that to conjugate the first generator set to the second, 7 must be fixed since it is the only element fixed by both generators of cycle-type $4^1 2^1$. Since $(16)(27)$ is conjugated to $(16)(47)$, 2 must be sent to 4 and the set $\{1, 6\}$ must be fixed. However, there is no way of simultaneously fixing $\{1, 6\}$, fixing $(1234)(56)$ and sending 2 to 4.

**Search for explicit polynomial counterexamples** Take $f'(x) = 7(x - \alpha)^3(x - \beta)(x - \gamma)(x - \delta)$, where $f(\alpha) = f(\beta) = 0$ and $f(\gamma) = f(\delta) = 1$, $\alpha \neq \beta$, $\gamma \neq \delta$ and let us say that $f$ has constant term zero.

Then

$$\begin{aligned} f(x) = x^7 &- \frac{7}{6}(3\alpha + \beta + \gamma + \delta)x^6 + \frac{7}{5}(\beta\gamma + \gamma\delta + \delta\beta + 3\alpha(\beta + \gamma + \delta) + 3\alpha^2)x^5 \\ &- \frac{7}{4}(\beta\gamma\delta + 3\alpha(\beta\gamma + \gamma\delta + \delta\beta) + 3\alpha^2(\beta + \gamma + \delta) + \alpha^3)x^4 \\ &+ \frac{7}{3}(3\alpha\beta\gamma\delta + 3\alpha^2(\beta\gamma + \gamma\delta + \delta\beta) + \alpha^3(\beta + \gamma + \delta))x^3 \\ &- \frac{7}{2}(3\alpha^2\beta\gamma\delta + \alpha^3(\beta\gamma + \gamma\delta + \delta\beta))x^2 + 7\alpha^3\beta\gamma\delta x. \end{aligned}$$

So

$$f(\alpha) = -\frac{1}{20}\alpha^7 + \frac{7}{60}(\beta + \gamma + \delta)\alpha^6 - \frac{7}{20}(\beta\gamma + \gamma\delta + \delta\beta)\alpha^5 + \frac{7}{4}\beta\gamma\delta\alpha^4$$

and

$$\begin{aligned} f(\beta) = &-\frac{1}{6}\beta^7 + \frac{7}{30}(3\alpha + \gamma + \delta)\beta^6 - \frac{7}{20}(\gamma\delta + 3\alpha(\alpha + \gamma + \delta))\beta^5 \\ &+ \frac{7}{12}\alpha(3\gamma\delta + 3\alpha(\gamma + \delta) + \alpha^2)\beta^4 - \frac{7}{6}\alpha^2(3\gamma\delta + \alpha(\gamma + \delta))\beta^3 + \frac{7}{2}\alpha^3\gamma\delta\beta^2, \\ f(\gamma) = &-\frac{1}{6}\gamma^7 + \frac{7}{30}(3\alpha + \beta + \delta)\gamma^6 - \frac{7}{20}(\beta\delta + 3\alpha(\alpha + \beta + \delta))\gamma^5 \\ &+ \frac{7}{12}\alpha(3\beta\delta + 3\alpha(\beta + \delta) + \alpha^2)\gamma^4 - \frac{7}{6}\alpha^2(3\beta\delta + \alpha(\beta + \delta))\gamma^3 + \frac{7}{2}\alpha^3\beta\delta\gamma^2, \\ f(\delta) = &-\frac{1}{6}\delta^7 + \frac{7}{30}(3\alpha + \beta + \gamma)\delta^6 - \frac{7}{20}(\beta\gamma + 3\alpha(\alpha + \beta + \gamma))\delta^5 \\ &+ \frac{7}{12}\alpha(3\beta\gamma + 3\alpha(\beta + \gamma) + \alpha^2)\delta^4 - \frac{7}{6}\alpha^2(3\beta\gamma + \alpha(\beta + \gamma))\delta^3 + \frac{7}{2}\alpha^3\beta\gamma\delta^2. \end{aligned}$$

The cases $\alpha = 0 \neq \beta$ and $\alpha \neq 0 = \beta$ are not actually symmetric this time.

**Case 1 $\alpha = 0 \neq \beta$** This gives

$$\beta^2 - \frac{7}{5}(\gamma + \delta)\beta + \frac{21}{10}\gamma\delta = 0, \tag{8}$$

$$-\frac{1}{6}\gamma^7 + \frac{7}{30}(\beta + \delta)\gamma^6 - \frac{7}{20}\beta\delta\gamma^5 = 1, \tag{9}$$

and

$$-\frac{1}{6}\delta^7 + \frac{7}{30}(\beta + \gamma)\delta^6 - \frac{7}{20}\beta\gamma\delta^5 = 1. \tag{10}$$

Subtracting 9 from 10, dividing by $\gamma - \delta$ and rearranging will give $\beta = \frac{p(\gamma, \delta)}{q(\gamma, \delta)}$, where $p$ is a homogeneous polynomial of degree 6 and $q$ is a homogeneous polynomial of degree 5. Like with $(2, 3 : 7)$, we will obtain a polynomial of degree 12, which is not solvable in general by radicals.

**Case 2 $\alpha \neq 0 = \beta$ and Case 3 $\alpha \neq 0 \neq \beta$** Similar to earlier, we ignore these cases since we are unlikely to find the polynomials explicitly.

### 4.1.4 Rational Coefficients

Müller's 'Primitive Monodromy Groups of Polynomials' [9] also lists the primitive groups for polynomials with rational coefficients, which is a proper restriction. In particular, the four infinite families still appear, but the only exceptional groups are $PGL_2(5)$, $P\Gamma L_2(8)$ and $P\Gamma L_2(9)$. None of these three exceptional groups are in Class (ii), so our counterexample polynomials cannot lie in $\mathbb{Q}[x]$.

## 4.2 Decomposing Polynomials

Suppose $f_*\underline{\mathbb{Q}} \cong g_*\underline{\mathbb{Q}}$, but $f$ and $g$ are not linearly equivalent. Then we can get more counterexamples by precomposing by the same polynomial $h$. That is, $h_*f_*\underline{\mathbb{Q}} \cong h_*g_*\underline{\mathbb{Q}}$, and $h \circ f$ and $h \circ g$ are not linearly equivalent.

**Conjecture 4.2.1.** Suppose $f_*\underline{\mathbb{Q}} \cong g_*\underline{\mathbb{Q}}$ and that $f = h \circ \tilde{f}$, where $\deg(\tilde{f}) > 1$. Then there exists $\tilde{g}$ such that $g = h \circ \tilde{g}$ and $\tilde{f}_*\underline{\mathbb{Q}} \cong \tilde{g}_*\underline{\mathbb{Q}}$

This would then give us a complete description of all counterexamples. The condition that $\deg(\tilde{f}) > 1$ is necessary, since otherwise we can take a counterexample that we have already found. However, we note that 'most' of the time, this is true even with $\deg(\tilde{f}) = 1$. The conjecture is trivially true when $\deg(\tilde{f}) = \deg(f)$.

# References

[1] Alan F. Beardon, Thomas Carne, and Patrick Ng. "The Critical Values of a Polynomial". In: *Constructive Approximation* 18 (2002), pp. 343–354.

[2] Glen E. Bredon. *Sheaf Theory*. Graduate Texts in Mathematics. Springer New York, NY, 1997. ISBN: 9780387949055.

[3] Javier Fresán and Peter Jossen. *Exponential Motives*. Book in preparation.

[4] Michael D. Fried. "On A Conjecture Of Schur". In: *Michigan Mathematical Journal* 17.1 (1970), pp. 41–55.

[5] Michael D. Fried. "Variables separated equations: Strikingly different roles for the Branch Cycle Lemma and the finite simple group classification." In: *Science China Mathematics* 55 (2012), pp. 1–72.

[6] Robin Hartshorne. *Algebraic Geometry*. Graduate Texts in Mathematics. Springer New York, NY, 1977. ISBN: 9780387902449.

[7] Mark Kac. "Can One Hear the Shape of a Drum?" In: *The American Mathematical Monthly* 73.4 (1966), pp. 1–23.

[8] Tom Leinster. *Basic Category Theory*. Cambridge studies in advanced mathematics. Cambridge University Press, 2014. ISBN: 9781107360068.

[9] Peter Müller. "Primitive monodromy groups of polynomials". In: *Proceedings of the Recent developments in the Inverse Galois Problem conference* 186 (1995), pp. 385–401.

[10] Eric Miles Renzo Cavalieri. *Riemann Surfaces and Algebraic Curves: A First Course in Hurwitz Theory*. London Mathematical Society Student Texts. Cambridge University Press, 2016. ISBN: 9781316569252.

[11] Tamás Szamuely. *Galois Groups and Fundamental Groups*. Cambridge Studies in Advanced Mathematics. Cambridge University Press, 2009. ISBN: 9780521888509.
`);
