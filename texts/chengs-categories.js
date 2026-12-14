/* Book text. Write in the book markup described at the top of books.js.
   Keep everything between the two backticks; don't type a backtick or a dollar sign followed by { inside. */
TEXT(String.raw`
Here are some of my notes from Eugenia Cheng's '[The Joy Of Abstraction](https://eugeniacheng.com/math/books/)'.

### Contents

+ Chapter 16 Universal Properties
+ Chapter 17 Duality
+ Chapter 18 Products and coproducts
+ Chapter 19 Pullbacks and pushouts
+ Chapter 20 Functors
+ Chapter 21 Category of categories
+ Chapter 22 Natural transformation
+ Chapter 23 Yoneda
+ Chapter 24 Higher dimensions
+ Epilogue: Thinking categorically

### Chapter 16 Universal Properties

### 16.1 Role vs character

> Characterising things by the role they play in a particular context is different from thinking about their intrinsic characteristics. We have seen a few examples of this already. We could describe 0 as a number representing nothing, which is describing it by an intrinsic characteristic. Or we could describe it as the unique number such that when you add it to any other number nothing happens. Not only does 0 play this role but, crucially, it is the only number that plays this role, so we can describe it by that role and all know we're talking about the same number.

In normal language we often use words that mix up whether we are talking about a role or an intrinsic characteristic.

This reminds me of when, aged 18, I was asked what a complex number is. I said "a number with a real part and an imaginary part". This was just describing it. The definition was a member of the complex field, which is the real field with the square root of minus one adjoined. And the real field is the unique complete ordered field.

### Chapter 17 Duality

An isomorphism is a *self-dual* concept.

### Chapter 18 Products and coproducts

> I strongly believe that after a certain point in this proof it's much easier to write your own proof than try and decipher the symbols involved. I think many (or most or all) mathematicians read research papers this way - reading just enough to try and work out the proof for themselves.

To think about: in some context, categorical products are arithmetic products and coproducts are arithmetic sums. This means that arithmetic products and arithmetic sums are dual concepts. But then we can view multiplication as repeated addition (indeed, this is the more usual way we see it). What's going on here?

### Chapter 19 Pullbacks and pushouts

> A product of two sets takes all the possible ways of making pairs, with one element from each set. But perhaps we want to make pairs that are coherent in some way, perhaps pairing up people who are the same height to be dancing partners, or pairing pants/trousers with shirts that are the same colour: we do that using a pullback.

### 19.7 Pushouts in topology

> Pushouts in spaces are a key way of glueing spaces together to make more complex spaces. The idea is that when we (physically) glue things together we choose an area on each thing where the glue will go, and then those areas get identified.

### 19.8 Further topics

### Pushouts in algebraic topology

> …a functor that we'll mention in the next chapter, which assigns to every topological space its fundamental group.

A big problem is then actually calculating what the fundamental group is as a group, rather than just as an abstract definition. Pushouts help us do this because of a wonderful theorem called Van Kampen's theorem. This tells us that under certain circumstances we can express a space as a pushout and then calculate its fundamental group as a pushout of groups.

### Chapter 20 Functors

### 20.6 Further topics

### Algebraic topology

> In fact the fundamental group construction is a functor $\pi_1:\textbf{Top}\to\textbf{Grp}$. Here, $\textbf{Top}$ is the category of spaces-with-a-chosen-basepoint, and the morphisms are continuous maps preserving the basepoint…a continuous map between topological spaces (preserving basepoints) produces a group homomorphism between the associated fundamental groups. Functoriality tells us that identities and compositions are respected. As it's a functor, we can immediately deduce that isomorphisms are mapped to isomorphisms,

…

Another example of a branch of mathematics based on a functor between large categories is linear algebra, which importantly relates the category of finite-dimensional vector spaces to the category of matrices.

### Chapter 21 Category of categories

### 21.1 The category Cat

> In good situations the free and forgetful functors are in a special relationship called an adjunction.

### Chapter 22 Natural transformation

### 22.10 Interchange

I like the comparison of the interchange law to origami fortune tellers.

### Chapter 23 Yoneda

### 23.1 The Joy of Yoneda

I like the footnote saying that "Yoneda" is the Australian category theory version of Mornington Crescent. Also happy to see that presheaves are important.

### Chapter 24 Higher dimensions

### 24.4 From underlying graphs to underlying 2-graphs

> Recall that one of the principles of 1-category theory was to take a "familiar" structure involving sets, and express it just using sets and functions rather than sets and elements. We then go round looking for the structure in categories other than $\textbf{Set}$.

### Epilogue: Thinking categorically

### Motivations

### The process of doing category theory

> Here is what a typical process of doing category theory might look like, in steps.

1. We see an interesting structure somewhere.
2. We express it categorically, that is, using only objects and morphisms in some relevant category.
3. We look for that structure in other categories.
4. We use it to prove things that will immediately be true in many different categories.
5. We investigate how it transports between categories via functors.
6. We explore how to generalise it, perhaps by relaxing some conditions.
7. We investigate what universal properties it has.
8. We ask whether it has generalisations to higher dimensions via categorification.
`);
