/* Book text. Write in the book markup described at the top of books.js.
   Keep everything between the two backticks; don't type a backtick or a dollar sign followed by { inside. */
TEXT(String.raw`
Brief notes on around 100 problems in Project Euler.

### Introduction

With a maths background, a few people have told me that it’s easy to learn to code, but unfortunately I’ve found that this isn’t the case. My first experience was using MATLAB for CATAM, which was very frustrating. Then in an office job, I used SQL, but not in any depth.

Until recently, I didn’t have much motivation to learn programming, and so my attempts at courses didn’t go very far. I’ve also heard that it’s better to learn with projects rather than courses, but again, until recently I had no projects in mind.

Now, I have tried a couple of projects recently, but didn’t get very far, maybe because I’d bitten off more than I can chew. I’ve also heard people say various things like “Why learn to code when LLMs can do it for you?” At their current capabilities (24/07/26) on free tiers, they are very good, but not quite enough depending on what you want to do. And if they fail, and you don’t have a good enough grasp of programming, then you’re left floundering.

### Finally…

I tried Project Euler, and have found it engaging enough to keep consistency. The first 8 or so problems, Copilot was on automatically in VSCode, which just meant that I gained nothing from solving the problems.

I then used LLMs as support, asking something like “what’s wrong with my code here?” As time went on, I got fluent enough to not need LLMs for most problems, and felt that I had cracked this level of coding.

ProjE has now improved my confidence in coding and programming, in a way that (1) MATLAB, (2) SQL and (3) just knowing how {{if}} and {{then}} work didn’t. I’ve felt like I’ve got a bit of muscle memory. There are some caveats: coding, programming and software engineering are big, and so I’m not proficient in most areas (e.g. web development, distributed systems).

I would only recommend ProjE to those who are pretty comfortable with the maths involved and for whom other routes into learning coding haven’t worked.

Additionally, I’ve stopped at the magic 1% 108 since beyond this point, while the programming gets more difficult, it doesn’t feel like new territory, and most of the increase in difficulty comes from the maths.

I never did this concretely, but there may be benefit in specific big O calculations to speed up a function. When I was solving, I’d try the way that was quickest and easiest to write first, and if that was too slow, I’d try to speed it up.

As long as SWE jobs exist, there’s the skill of handling a big existing codebase (or creating one collaboratively), which ProjE doesn’t address. This includes forks, merging and version control. I also didn’t do much error handling (only in one problem).

ProjE also doesn’t touch classes or NumPy (although there’s a decent chance NumPy would have helped throughout - in fact, might have been overkill, like using Fermat’s Last Theorem to prove that $\sqrt[3]{2}$ is irrational).

### Note

As I mentioned, Copilot was automatically on when I started Project Euler in VSCode. It wrote so much that I wasn’t learning anything, or finding it fun. Later on, LLMs helped me with my basic mistakes (e.g. forgetting {{:}} after defining a function). As time went on, I could mostly work out any errors based on the error message that I got.

I’m still working out the best way to collaborate with LLMs on problems (and each time I update, I’m probably then out-of-date…). At one point, I moved to only asking on the hour (it’s a personal project, so there’s no external pressure). The extra thinking time often meant I cracked the problem anyway, especially in the process of writing the prompt (since I would try to cover the obvious bases). With more time, it often didn’t occur to me to use an LLM, as I thought I was able to (and was!) to muddle through using 5-year old techniques like checking the same StackOverflow thread for the eighth time.

The approach of getting a lot of help near the beginning is a bit similar to what I’ve seen for Olympiad problems and cryptic crossword clues. It’s like your early thinking is nowhere near good enough, it’s quicker to learn some good thinking by seeing it rather than ‘first principles’.

To get to the magic 108, I did half ‘cheat’ - by picking off the easier problems, rather than forcing my way through a more difficult problem that’s earlier numerically. I also ‘hacked’ my way by idling on other stuff while computationally expensive code ran, rather than optimising for speed.

All in Python, although note problem 72.

My notes below may include answers, or hints. Of course, if you’re trying to cheat there are easier ways.

---

## The problems

9. I didn't use any code for this since I know the structure of the Pythagorean triples and the numbers are small enough.
10. 
11. This was frustrating not because of the coding itself but pasting the digits into VSCode. For some reason it doesn't like when I paste text with line breaks, so I paste as a single line, but then that merges the final number on one line with the first number on the next line.
12. This forced me to think about computational complexity because counting the number of divisors of {{n}} by checking divisibility by all numbers less than {{n}} takes far too long for the numbers in this problem. Technically I didn't solve this perfectly since I ignored the number of factors in a square number.
13. The numbers were small enough that I could just work out the sum, and then take the first ten digits - I'm not sure if it's getting at something more detailed. For example, if the problem was with far larger numbers, and far more of them, then maybe I'd need a better method for only finding the first handful of digits, rather than working out the whole sum. I'm not sure how carrying would work...
14. Put the wrong answer in at first because of indexing starting at 0. Writing this down shows that I don't know all of the computer science terminology, since I'm not sure if I mean indexing.
15. I'd seen problems like this before, so I assumed that it was $\binom{m+n}{m}=\binom{m+n}{n}$, and it was. So no coding needed, just paste into a calculator.
16. Again, similar to 13, I think I just worked out $2^{1000}$, and then found its sum of digits, rather than doing something more clever.
17. I did this on paper...
18. I mostly coded this, but got lazy in the wrong way by not properly working out the indices, or dealing with the edge cases, and just asking Claude. As for pasting the numbers in, I edited that manually because it was quicker at the time, although now that I think about it, I knew that I'd have to do the same for Problem 67, which is far too large to do manually, so that was kind of counterproductive...
  - Given that I'd have to do a quicker algorithm for 67, I wrote it here as well.
19. ...I made some progress in my head, then was going to solve it on paper. But then I realised the answer is going to be about 1200/7, so just guessed one answer, that was wrong, guessed another, that was right.
  - I don't know if this is part of the programming mindset or not.
20. Like 13 and 16, just worked out $100!$ and then found its sum of digits. I considered first doing the sum without the powers of 10, but seemed like that wouldn't help too much. For example, that wouldn't work it you asked me to find the sum of digits of $10^9!$, I'd need an even stronger method for cutting the time down.
21. I just looked up the list of amicable numbers and summed them with a calculator. I'm half cheating myself here by looking up the list, since I was aware I wouldn't know I'd break the problem down otherwise. Although I have realised that I should write a sum-of-factors function that I can call again and again.
  - I could have 'cheated' in this way before LLMs, even before Google probably.
22. Not too bad, turns out sorting alphabetically is easy with {{names.sort()}}. The file is initially a tuple, then turns into a list (what's the difference?). Also converting letter to number wasn't too bad, but I first got it wrong by mixing lowercase and uppercase.
23. This finally forced me to write a function that I'll call again and again, the {{sum_of_factors}} one. (which is kind of a hacky function anyway) and then the function I wrote for this is hacky.
24. Did this manually with a calculator. It almost certainly would have been quicker to code, but take more maximum thinking power.
25. Not sure how to tackle this one...almost too big for Python, and my hacks at guessing the answer aren't working. Maybe - yes, I've misunderstood. 4756 didn't work? nor 4757. Fuck it, I'm leaving this for now.
26. Okay, I hacked this one, and I don't even know how I'd do it programmatically (e.g. for {{d=10**6}}) Even typing {{1/7}} gives you a handful of digits, but there's no way that you can see all the digits for the answer (is there?) Hacked because you get long repeats with primes, so just tried large primes.
27. Found this one fun, I could see that it involved a non-trivial (for me) amount of breaking down, but could see that I could do it.
28. Did this on paper and then the final sum with a computer. If it helps, I also checked their answer with my formula...
29. Did this by in my head and on paper...
30. Did after 34, so maybe I could say that it's satisfying, but almost easy enough that it wasn't satisfying.
31. When I tried to nest this in a single function, I wrote it incorrectly. So I wrote functions to find the number of ways for just 1p and 2p, then 1p, 2p and 5p in terms of that, and so on. Given the structure of the problem, there's probably a way without writing multiple if statements, since they're pretty similar.
  - Looking at the forum, some people don't like recursion (why?) and maybe dynamic programming works instead? I don't know what dynamic programming is.
  - But, yeah, people do it without writing out the same thing over and over again.
32. I haven't solved this yet, but a few of these questions are manipulating strings. How much does that happen in real-world code? Don't get me wrong, I love this website, but it means that a lot of problems are based on number-base problems, which aren't very deep.
  - I talked about this with Claude a bit. So, string manipulation is kind of important: API calls, reading files, maybe some URL stuff. Maybe slightly different in this ProjE context, but not that much
  - There's a tension in my mind between 'hack'-y code that works and doing it elegantly and efficiently. Claude says that for puzzles like these, if it hacks, then it works. But for production code, it needs to be readable and maintainable. But then if something is inefficient enough, then you can't really say that it works. Speed is one of the requirements, but it's tricky to think this way for me.
  - Importing {{permutations}} feels like a bit of a hack, I don't know.
33. I've seen this concept before so knew a second case. A third case came to me quickly and the fourth case took about five minutes of thinking.
34. Pretty satisfying to break down, although I don't know how you'd handle the maximum without a bit of 'mathematical' knowledge.
35. Frustrating...because my computer easily handled up to 10^5, but not 10^6. Ahhh, not too long - went for a wee and it was there when I came back.
36. Okay, so breaks down easily enough, {{bin}} is built-in to Python so didn't really need to think about it (I mean, yeah, I can see a way if I can call $\log_2$, and even if not, I can see a way (maybe? yeah) with {{2**}}) And then the string manipulation is just a bit hidden with {{s[::]}} nonsense that's not obvious. I think it's called splicing.
37. Well, I found the first 10 using pen, paper and looking at lists of primes online, but it looks like the 11th has more than 6 digits. Not sure if I'll persevere...23, 37, 53, 73, 313, 317, 373, 797, 3137, 3797 (which we're given)
  - Persevered a bit, failed, so have to do some coding, lol
  - Tried badly, asked Claude to correct, still didn't work (I mean, Claude was right to correct me, but I've definitely done something wrong)
  - Yeah, some index was just off by one...
38. Mostly in my head, a bit on paper, no code
39. Such a garbled way, and not much coding.
40. Tried and failed this on paper. Uh, I don't know how though, but easy enough on code. Create the fractional part (using {{+=}} to combine strings) and then taking the appropriately indexed characters of that string
41. Uhhh, consider what $n$ should be at just look at a list of $n$digit primes, no code needed...
42. Pretty straightforward
43. Did on paper...
44. I think you should store the pentagonal numbers (in memory/cache) so as to not keep computing them again and again. Additionally, should analyse the complexity and why it's taking so long. And, since I'm looking here, I should do all up to and including the first hardest problem, but then stop due to, uh, diminishing returns.
  - Okay, this is some esoteric computer rubbish. Checking {{if D+P_j in lop and D+2*P_j in lop}} takes ages ($\mathcal{O}(n)$ or something) where {{lop}} is a list, but it's something like $\mathcal{O}(1)$ when you use {{lop_set}}, i.e. a set instead of a list?!
  - It's stuff to do with a hash table
45. I just used OEIS...again, I don't know if this counts as part of the programming mindset or is cheating myself.
46. Pretty straightforward, made a small mistake at first with range limits.
47. This took far too long, so I worked on making my functions computationally less complex. So for finding the number of distinct prime factors of an integer, initially that found the \$n\$th prime...by cycling through them a lot, so I was working out 1st prime, then 1st+2nd, then 1st-3rd, and so on, which is more than necessary. Hence, different function to get an appropriate list of primes to find the number of distinct prime factors...but that still takes too long
  - Except, I'm computing the list of primes each time when I call {{distinct_primes}}...
  - Finally, although the method involved computing the list of primes up-front...which only works if you know how big you need to go. It'd be better if my method computed along the way.
  - I'm struggling to reconcile the desire for compositionality versus computationally cheap
48. The numbers were too small since you can just compute it manually. Given the structure of the question, it'd likely be computationally cheaper to find the smallest power of {{i}} with at least 10 digits, correspondingly work out the final 10 digits of {{i**i}} and then sum those.
49. Hmm, there aren't that many 4-digit primes...which actually isn't that helpful, as there are still too many. Do I find arithmetic progressions of length 3 in the primes?
  - Yeah, did that, then found those with the same set of digits. cool. btw there are a lot of length-3 APs
50. The sum of the first 547 primes (let's say 550 to be on the safe side) is more than 1 million, so we'd only need to check sums of shorter lengths. Somehow pretty straightforward, although I don't know 'theoretically' what my maximum should have been - I could have worked it out using the prime number theorem.
51. Tricky, I don't know how this is just level 2, I'll see what the thread says
  - I got a method that worked (couple of nested functions, I would have already put that at level 2 for using combinations), but then that was too slow. I hacked it a bit by considering modulo 3 and only looking at those with at least three digits the same - wasn't sure how much this would have sped it up.
  - No one in the thread seems to have a better idea, using some smarter structure. Or, maybe I should have done it a bit better perhaps.
52. Eh, my code was very hack-y, and I could have guessed the answer anyway.
53. Not too bad.
54. Manageable but a pain.
  - What on Earth is going on with {{Euler54_numerise}}? Why isn't {{81}} updating to {{12}}?
55. Not too bad, although I think I could have done it more slickly.
56. Pretty straightforward. Python handled these powers fine, no need to do anything clever with digit sums.
57. Okay, although maybe it counts as cheating to use the Python fractions package
58. Kinda frustrating...since I had a way that kinda shoulda worked by computing the fraction, but it just took too long. And then Claude just killed the problem. I guess I realised what the better way was...
59. I got frustrated by this...and funnily enough, I feel like I should have had the requisite knowledge. I missed that the most common character is going to be space, not the letter E. But I also somehow missed these letters ones when testing all values.
60. A tricky one, let's write down my thoughts for working out.
  - It's not obvious to me mathematically that such a set necessarily exists. It could easily be the case that there's a cap on the size of these sets. This is okay, since we then don't search 'indefinitely' but cap at some maximum prime, and then say 'there's no set in this region'.
  - For the approach, it's also not clear how to minimise the set's sum. Once you've found some set, you've then got an upper bound which is easy enough to work on, so any approach to find sets works.
  - However, what should the approach be to find sets? I can easily see the set of size 2 ($\{3,7\}$). My thought so far is to create a 'matrix' of pairs that work. i.e. row {{i}} column {{j}} is 1 if and only if {{int(str(prime[i])+str(prime[j]))}} is prime. And doing this takes too long once the maximum prime you're handling is 10,000. Does that indicate that the solution comes before then?
  - Maybe we can extend the set of size 4 into one of size 5, try that as an upper bound, and then go from there?
  - I've briefly considered some thoughtful prime filtering, such as using divisibility by 3, or ignoring 2 and 5, but that doesn't seem to reduce the complexity.
  - Even once we've got the matrix, I can think of a horrid way to find a set of size {{k}} but not a nice way...
  - Okay, I worked out that at least one problem is checking membership of lists rather than sets, so changing that speeds up a lot.
  - 
  - Fine, I'm still confused. Most subsets of size {{k}} won't work, so we build out from pairs that do. We can filter the list, but this seems silly to me and I don't care. To be clear Claude, I wasn't missing the idea of building the compatibility graph, indeed I did this. I first tried searching all subsets of size {{k}} but then improved upon this later. Halving the time isn't really relevant with mod {{3}}, I recognised that shortcut but can't be bothered to put it in for the benefit. And yes, I've already built that dictionary. And yes, I can see that we should extend a given clique...but this wasn't working! It was taking far too long with the sets I tried!
  - I feel like I'm still missing something. I must have written bad code.
  - Finally done it, but I still think this is more difficult than the level implies.
61. Straightforward-ish, just some loops and so on
62. Did it pretty hackily, but not too bad.
63. Paper and calculator. I almost think the maths is too simple here to even bother with a computer...so tomorrow I should look at the coding properly (although I might be too busy...)
  - Let's take a second look. It's tricky to think of it as a function - so how do you - ah, you can just write the script natively in the python file {{projecteuler.py}}. Or, you can make it a function by looking for all $n$digit numbers which are $n+x$ powers. Here $x=0$. Trouble is $x=-1$ has infinitely many solutions with powers of 10, so it's not, so clear.
  - You need some kind of mathematical understanding to know when to stop with $x=0$.
  - A better mathematical way would have been to jump to logarithms...yeah, I feel like that's the most sensible solution, and so at that point, well. Perhaps someone who's simultaneously a pretty good mathematician and a very good programmer could do it quickest by coding the whole thing for digits 1 to 9.
64. I know that I'll need continued fraction expansions for other problems. Here I was using the sqrt aspect, so my code wouldn't work for other irrationals. I don't know how, in those cases, you'd handle the floating points.
65. Not too difficult, although maybe it's hack-y to use the {{Fraction}} package.
66. This requires...some thought. So, I first tried it naively (searching through $x$ until you find a solution...). But I'm pretty okay with continued fraction expansions, needed a refresher from Wikipedia, but then it wasn't too difficult to code, so I think the difficulty is overrated.
67. The same as problem 18 but with a bigger triangle - which means formatting it properly. Okay, learned about {{extend}}, {{EXTEND}}!!! similar but not the same as {{append}}.
68. A bit unsatisfying
  - After a little bit of thinking, I felt like there wouldn't be many solutions. I tried to narrow down the search space in my head and on paper, but it was quite fiddly. I realised I obviously going to have to code something, and I tried using a way that checked throughout, e.g. by looking at sums, and then using {{remove}}. But {{remove}} is weird, and I still need to look into it.
  - So eventually I just looped over all 362,880=9! permutations of 1 to 9, and saw that only four came out. And then the maximum string can just be found on paper at that point.
  - Ah, okay, chatted to Claude about {{remove}}. {{backup = lst}} does not create a copy, but just gives it a new name, so all changes track from one to the other. So instead, something like {{lst[:]}}, {{lst.copy()}}, or {{list(lst)}}.
69. Too slow so far, I need to think about algorithms...
  - No, looked into the maths and it's far easier that way, needs no coding, a calculator helps.
70. Not solved yet, but we must have $p>1324$ for any prime $p$ dividing $n$...
  - Right, that got us there. This was a strange-ish question. The naive way is to go through integers, searching for those with $\varphi(n)$ containing the digits of $n$, but in a different order. This is too computationally expensive.
  - Given that we're looking to minimise $n/\varphi(n)$, we're looking for something with few distinct, and large, prime factors. Primes themselves won't work because of the permutation restriction. So semiprimes and primes squared. I tried making a list of these (and could have done with more time) but didn't get that to work.
  - Then I tried the smaller prime starting at sqrt(limit) and going down. The first one appeared, but I saw that it wasn't accepted. But I knew it had a small ratio, so smaller ratio must work, and so at that point I knew (rather than just a hunch) that we can only have at most two prime factors. Then it was about trying it more
71. Right, my first algorithm was to find the whole list, which was far too computationally expensive, so I dropped that.
  - Then I just looked at the closest number for each denominator $d$. But this is also taking far too long...? And I don't know why. I tried 428571 as a reasonable guess but it was incorrect.
  - Oh, just guessed, but now I need to ask why my code takes so long.
72. Kinda interesting
  - So it's simple enough to get something that 'works', but it takes too long. I thought about mucking about with the maths, but got stuff with lots of $\mu$, so still the fundamental prime nonsense. I went ahead with just searching for a quicker algorithm, and managed to translate C++ code on a website into Python. Not exactly sure why it works, idc tho
73. Just computed how many there are in total, guessed to get 1/6 of them (had to try a handful of cases)
74. Quite satisfying to break this problem down into different functions. I think it could probably have been computationally easier (e.g. combining chains) but it worked well enough.
  - Okay, you can take memory and save on time by storing the factorials of 0-9
  - Similarly, once you start a chain (e.g. 3->6->720->5043->151->122->5->120->4->24->26->722->5044->169->363601->1454->169) you now know the lengths of the chains not just for 3, but for all of those. So if you store them automatically, then no need to recompute.
75. Interesting one here since I misunderstood the maths
  - $(u,v)$ with $u>v$ coprime isn't sufficient for $(u^2-v^2, 2uv, u^2+v^2)$ to be a primitive Pythagorean triple - you also need not both odd.
  - And I kinda overthought the array structure needed, given that in the matrix, one column would just be integers
76. Okay, I'm half proud of this one
  - It took a lot of debugging, but I didn't have to use an LLM, just a lot of fiddling with indices and understanding what I wanted to do
  - Also took a bit of time to understand what the algorithm should even be
77. Just took some fiddling with the previous one
78. Fine - I had a method that 'worked' (well, it's just modifying the previous ones) except it was too computationally expensive. The cheaper way is to use Euler's pentagonal formula, and work mod 10^6. Claude just wrote the code...
79. Uhhh, no coding or paper, some weird half-deduction
80. Not too complicated, although I did butcher it a bit. I didn't see a way to do it by 'just' computing the square root, so had to work out the decimal expansion digit by digit
  - And in doing so, I was appending the final digit
  - Doing this with string nonsense took far too long, but fortunately it worked out with just {{+=1}}.
81. Somehow quite fiddly, but nothing groundbreaking.
82. I feel kinda lucky that I didn't have too many bugs here. The algorithm was pretty straightforward fortunately.
83. 
84. Interesting: guessed 101500. and 100015. Neither correct. Kinda glad, because it'd feel like cheating to not code this all, but if I found by chance, then coding it feels a waste of time.
  - assuming number of goes across games is the metric, {{10**7}} is feasible, *maybe* {{10**8}}
  - Huh, even at 1000 games of 1000 turns, I didn't get the right distribution for the top 3 on 6 dice - but it worked at just 100 games of 100 turns for 4 dice
    - I know this is chance
    - Strange, I did this a couple more times for 6-sided dice, and got 10, 24 pretty consistently - but then third most likely as 19 or 25.
  - I first thought about updating the distribution of probabilities turn-by-turn - but then realised that the Markov chain wasn't 'simple' since you have to take dice rolls into account. I thought about ignoring this (e.g. $\frac{1}{216}$ chance with 6-sided dice) but then realised $\frac{1}{64}$ probably isn't insignificant for 4-sided dice.
    - In any case, my approach would have just been to run it for lots of turns, rather than doing the exact Markov chain 'final' probabilities
    - Actually, you should really take into account the order of the card lists - if my maths is correct (it might not be) this is then something like {{40*3*binom(16,2)*binom(16,10)=115315200}} - is this too big of a matrix for it to handle?
  - So then did a bunch of simulations - mostly okay, only a couple of bugs
  - Mostly satisfying, although my way I didn't know I had the right answer until submission. I like that it was modelling something 'real-world' - most of the difficulty came from the intricacies of the game, rather than difficult abstract maths.
85. Okay, so the number of rectangles inside a $m\times n$ is $\binom{m+1}{2}\binom{n+1}{2}$. Say $m=n$ (it doesn't), then $m=n=52$ is too small and $m=n=53$ is too big. What this says is to then consider going down from $m=54$ with $n$ going up, checking how close you can get each time.
  - My code here was badly written, so basically did this manually.
  - But I don't think there's anything 'computer-science'-wise that needed to be particularly slick
86. ...I did this badly. There's some straightforward geometry and algebra which reduces to how you know a triple works. Then, at that point, you could do something smart, but I did brute-force, which took a while but manageable. Less thinking effort than doing it properly. I didn't even let the code finish, I got close and guessed.
87. This was pretty straightforward, I don't know why the difficulty was a 3?
  - Looking at the thread, doesn't seem as if other people did it particularly quicker. I spose I didn't need to recompute the lists of primes, but that's not changing the complexity in a big way. I could have probably written my code more slickly to handle all of this.
  - Here's Claude's version

~~~
def euler87(limit):
primes = list_primes(int(limit**0.5))
results = set()
for p2 in primes:
    a = p2**2
    if a >= limit:
        break
    for p3 in primes:
        b = p3**3
        if a + b >= limit:
            break
        for p4 in primes:
            c = p4**4
            total = a + b + c
            if total >= limit:
                break
            results.add(total)
return len(results)
~~~

  - In particular, here are the points
    - Just build up a set, rather than a list, and converting to a set
    - Name things more appropriately
    - {{max}} is the name of something else, so use {{limit}} I guess?
    - Use {{break}}, which means that you don't do loops you know that you don't need to do
88. I only started on this, but $n\le2k$ from $\{1,1,\cdots,1,2,k\}$. Also easy to see $k\le n$. You can have $n-k\approx\log k$ with $2^m-2m$ ones and $m$ twos. I suspect that this is closer to the truth.
89. Shucks, I got 740 on my first try but that's wrong. Not clear how to debug this...
  - I also tried 739 and 741 in case I was somehow one off, but that's not it
  - After spot-checking a few things, it's not clear to me what's going wrong. Like, it wasn't somehow summing incorrectly. But the values of the saved number of characters seem correct. Let me reread the question. Yeah, it says "find the number of characters *saved* by writing each of these in their minimal form."
  - So I guess their must be a weird bug in the code to find the minimal length that only crops up rarely?
  - Also tried 738 and 742...I'm tempted to ask Claude. Yeah, let's write that prompt and ask in a few minutes.
  - The trouble was the 'tidying' file code, since I got rid of {{\n}} for most lines...except this doesn't exist on the final line...so I took off the final character there.
90. Uhhh, I tried to narrow it down a bit by hand. But turns out it's easier to pass everything to code, and doesn't require any sophisticated ideas...
91. Uhhh, you can just Pythagoras across them all. Not sure what the difficulty is.
92. Pretty straightforward, although could have traded some space for recomputing
93. Satisfying to have solved this.
  - I did have to ask Claude for help to pass an arithmetic operator as an argument, but got it to work. I have a feeling that my code is quite hacky, but fortunately everything was small enough that this wasn't a problem. For example, I listed all four possible arrangements of brackets manually, whereas if we were looking at larger sums, then that wouldn't have been possible.
  - Doesn't seem like anyone in the thread has a smart answer
94. Kinda cheated my system by holding off a day before inputting my answer. I suppose I won't know if it's correct.
  - I didn't need any help on the programming, but looked up some maths to see whether a quadratic expression is square - and that uses Pell's, again.
  - This problem is kind of making me move away from ProjE, since it was far more maths than programming. Maybe I'll leetcode.
95. Cheated by looking on Wikipedia. Um. I could have done that before LLMs to be fair.
96. Need to fix {{Euler96qupdate}}, {{Euler96rupdate}} and {{Euler96supdate}}
97. Not too bad
98. Anagrams of words are rare, so can probably find all of those first.
  - I found this code quite convoluted...I think I could have thought about a bit more properly before diving in
  - I got some code that checks whether a pair of anagrammatic words have corresponding squares - this takes too long for 9 letters, but fortunately I tested a few length letter words, found the largest I had so far, tested that, and it was the correct answer.
  - Let's see what they're saying in the thread
99. Required a bit of string handling, but easier to look at the file. Although I did just ask Claude to do it. The maths otherwise here was easy.
100. Okay, this is frustrating, I need to see what they say in the thread. - So, note that I first had a formula to work this out, but it failed somewhere between {{10**5}} and {{10**8}} I guess some float nonsense? Still, I did a more hack-y way, but it ended up taking too long. And then, since it was taking too long, I found it on OEIS (which, tbf, I could have done before AI...)
108. Took too much brute-force, maybe 110 will force me not to.
112. Straightforward, I was avoiding the last four I've got left in the first 100.
113. Straightforward
119. Not the cleanest, but it worked.
120. Fine. I was lazy on this but that was enough - checked the list for a few {{a}} and guessed that the pattern repeated after {{a}} or {{2a}} depending on the parity of {{a}} (didn't check the modular arithmetic) and then computed max. I didn't even both coding the modular arithmetic properly, which should have sped things up a lot.
  - Actually, I had a quick go on the modular arithmetic, it didn't make things instant - maybe do powers with the powers of 2 thing?
124. Funny. So I first did the code 'naively' by finding each {{rad(k)}} and creating a list that way. Even by storing the list of primes in memory this takes too long for {{10**6}}, which I thought was what I was aiming for.
  1. Then I wrote a better function, kind of by filtering through the primes (if that's the right phrase)
  2. But turns out I only needed {{10**5}}! Anyway. I just kinda hacked it once I founded the {{k}}th value of {{rad(n)}} - I could have written some code to find the appropriate {{n}} but didn't bother, just did that bit manually.
145. Didn't bother any speedup (probably some reason those of a given number of digits have no solutions), I just left it to run for a while.
836. A tough one, I had to look at MSc algebraic geometry notes.
- ***The code***

*(The code is on [GitHub](https://github.com/georgec31/learning-AIse/blob/main/projecteuler.py).)*
`);
