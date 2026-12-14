/* Book text. Write in the book markup described at the top of books.js.
   Keep everything between the two backticks; don't type a backtick or a dollar sign followed by { inside. */
TEXT(String.raw`
Combining two of my interests, the Listener crossword (found weekly in the Saturday Times) runs a crossnumber quarterly, appearing on the penultimate Saturdays of February, May, August and November. I'll go into number [4647](https://listenercrossword.com/Solutions/S2021/Notes_4647.html) from earlier on this year.

(spoilers for the crossnumber solution)

At the end of the crossnumber, there is an ordering of [15] in which every adjacent pair of numbers sums to a triangular number, and the last and the first numbers do as well. It is unique (up to starting at a different point or reversing the order): 1 5 10 11 4 2 8 13 15 6 9 12 3 7 14 (1). (i.e. 1+5=6 is a triangle number, 5+10=15 is a triangle number, ... , 7+14=21 is a triangle number and finally 14+1=15). Recall that the triangle numbers begin 1, 3, 6, 10, 15, 21, 28, 36, ... [OEIS](https://oeis.org/A000217). The $n$th term is $n(n-1)/2$.

The interesting thing to then do is consider which other numbers you can do this for. That is, for which $n$ can you order $[n]$ such that the sum of each adjacent pair of numbers is a triangle number and also the sum of the final and first numbers is also a triangle number? $n$=1, 2 can be done trivially. $n$=3 to 11 cannot be done since 3 can only be next to at most one number, which is 7 once it appears (we don't have repetitions, so 3+3=6 isn't an option, 3+7=10 and the next triangle number is 15=3+12). Then $n$=12, 13 both have unique solutions.

$n=$14 doesn't work, here's why. 14 can only be next to 1 and 7, 13 can only be next to 2 and 8, so 8 has to have 7 on the opposite side to 13. Now 3 can't be next to 7, since it's already next to 14 and 8, meaning 3 only has one neighbour.

My conjecture is then that for every $n$>14, there exists an ordering of $[n]$ satisfying the above condition. One solution for $n$=16 is 1 9 6 15 13 8 2 4 11 10 5 16 12 3 7 14 (1). This easily extends to $n$=17 by placing 17 between 4 and 11. And then this extends to *n*=18 by removing the string '5 16 12', putting this string between 1 and 9 and placing 18 between 3 and 10. These extensions seem a bit ad hoc, but there may be a way of extending generally.

This problems translates naturally to graph theory. Let $V=[n]$ be the set of vertices, and let (undirected) edge $ij$ be present if and only if $i+j$ is a triangular number. Then we are looking for a [Hamiltonian cycle](https://en.wikipedia.org/wiki/Hamiltonian_path). My hope is then to use some 'obvious' graph statistic which guarantees a Hamiltonian cycle. Some candidates, such as minimum degree and edge density, don't work. There is the counterexample of two copies of $K_{n/2}$ with a single edge between them: this has minimum degree $\sim n/2$ and edge density $\sim 1/2$, whereas our induced graphs have minimum degree $\sim\sqrt{n}/2$ and edge density $\sim1/2\sqrt{n}$.

The more promising side is that according to [this](http://web.mat.bham.ac.uk/combinatorics/LMS-EPSRC/MichaelLectures3_4.pdf), a random graph on $n$ vertices with edge density $p(n)=(\log(n)+\log\log(n))/n$ has a Hamiltonian cycle with high probability, which is far less than our edge density. Yet I'd like a more concrete statement than a probabilistic one and furthermore our graph isn't random. I'm hopeful that due to our graph's pseudo-regularity, we can get a Hamiltonian cycle.

Two ideas I've not explored yet which may be fruitful are (1) finding a subgraph of our graph which is quite 'standard' and so can easily find a Hamiltonian cycle and (2) looking at the Hamiltonian cycle polynomial or graph polynomial.
`);
