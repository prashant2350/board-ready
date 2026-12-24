(window.SHEETRAW = window.SHEETRAW || {}).maths = String.raw`
## Real Numbers
# Key results
=* a = bq + r,\quad 0 \le r < b \qquad \text{(Euclid's division lemma)}
=* \text{HCF}(a,b)\times\text{LCM}(a,b) = a\times b \qquad \text{(for two numbers only)}
-* Fundamental Theorem of Arithmetic: every composite number is a product of primes, and this product is unique apart from the order.
- HCF = product of the smallest powers of the common primes. LCM = product of the greatest powers of all primes.
- HCF always divides LCM. Co-prime numbers have HCF = 1, so their LCM is their product.
# Irrational numbers
- √2, √3, √5 and numbers like 3 + 2√5 are irrational.
- Rational + irrational = irrational. Non-zero rational × irrational = irrational.
- Proof pattern: assume it is p/q in lowest terms, show p and q share a factor, so it is a contradiction.
# Decimal expansions
=* \dfrac{p}{q}\ \text{terminates if } q = 2^m \times 5^n
- If q has any other prime factor, the decimal is non-terminating and repeating.
# Exam tips
- Use prime factorisation for HCF and LCM questions of 2 or 3 numbers.
- Word problems (for example "largest number that divides ... leaving remainders") need HCF of (number − remainder). "Smallest number / meeting again" needs LCM.

## Polynomials
# Zeroes and coefficients
=* \alpha+\beta = -\dfrac{b}{a},\qquad \alpha\beta = \dfrac{c}{a}\qquad (ax^2+bx+c)
=* \alpha+\beta+\gamma = -\dfrac{b}{a},\ \ \alpha\beta+\beta\gamma+\gamma\alpha = \dfrac{c}{a},\ \ \alpha\beta\gamma = -\dfrac{d}{a}\qquad (ax^3+bx^2+cx+d)
= x^2 - (\alpha+\beta)\,x + \alpha\beta \qquad \text{(polynomial from its zeroes)}
# Useful identities
=* \alpha^2+\beta^2 = (\alpha+\beta)^2 - 2\alpha\beta
= (\alpha-\beta)^2 = (\alpha+\beta)^2 - 4\alpha\beta
= \dfrac{1}{\alpha}+\dfrac{1}{\beta} = \dfrac{\alpha+\beta}{\alpha\beta}
= \alpha^3+\beta^3 = (\alpha+\beta)^3 - 3\alpha\beta(\alpha+\beta)
# Graphs
- Zeroes are the x-coordinates where the graph cuts the x-axis. A polynomial of degree n has at most n zeroes.
- A quadratic graph is a parabola: opens upward if a > 0, downward if a < 0. It cuts the x-axis at 2, 1 or 0 points.
- A cubic graph cuts the x-axis at most 3 times (at least once).
- Linear polynomial has 1 zero: −b/a.
# Division algorithm
=* p(x) = g(x)\cdot q(x) + r(x),\quad \deg r(x) < \deg g(x)

## Pair of Linear Equations in Two Variables
# Conditions for a1x + b1y + c1 = 0 and a2x + b2y + c2 = 0
| Condition | Lines | Solutions | Type |
| $\frac{a_1}{a_2}\ne\frac{b_1}{b_2}$ | Intersect | Exactly one | Consistent |
| $\frac{a_1}{a_2}=\frac{b_1}{b_2}=\frac{c_1}{c_2}$ | Coincide | Infinitely many | Consistent (dependent) |
| $\frac{a_1}{a_2}=\frac{b_1}{b_2}\ne\frac{c_1}{c_2}$ | Parallel | None | Inconsistent |
# Methods
- Substitution, elimination and graphical method are all required.
=* \dfrac{x}{b_1c_2-b_2c_1}=\dfrac{y}{c_1a_2-c_2a_1}=\dfrac{1}{a_1b_2-a_2b_1}
# Word problem set-ups
= \text{Two-digit number}=10x+y,\qquad \text{reversed number}=10y+x
= \text{Downstream}=u+v,\qquad \text{Upstream}=u-v
= \text{Distance}=\text{Speed}\times\text{Time}
- Fractions: let the fraction be x/y. Ages: use "x years ago / after y years". Cost problems: pair the two purchases.
- Check the answer in both equations.

## Quadratic Equations
# Solving ax² + bx + c = 0 (a ≠ 0)
=* x = \dfrac{-b \pm \sqrt{b^2-4ac}}{2a}
=* D = b^2 - 4ac
| D | Roots |
| $D>0$ | Two distinct real roots |
| $D=0$ | Two equal real roots, $x=-\frac{b}{2a}$ |
| $D<0$ | No real roots |
- Methods: factorisation (split the middle term), completing the square, quadratic formula.
=* \text{Sum of roots}=-\dfrac{b}{a},\qquad \text{Product of roots}=\dfrac{c}{a}
= x^2+bx=\left(x+\dfrac{b}{2}\right)^2-\left(\dfrac{b}{2}\right)^2 \qquad \text{(completing the square)}
# Word problems
- Typical types: consecutive integers or numbers, product of ages, speed and time (a train or boat), area of rectangle or triangle, work and time.
-* Reject negative or fractional answers when the quantity is a length, age, time or count.
- Always write "Let the ... be x" and form the equation before solving.

## Arithmetic Progressions
# Formulae
=* a_n = a + (n-1)d
=* S_n = \dfrac{n}{2}\,\bigl[\,2a+(n-1)d\,\bigr]
=* S_n = \dfrac{n}{2}\,(a+l)
= d = a_2-a_1 = a_{n+1}-a_n
=* a_n = S_n - S_{n-1}
= n\text{-th term from the end} = l-(n-1)d
# Handy results
-* Three terms in AP: a − d, a, a + d. Four terms: a − 3d, a − d, a + d, a + 3d.
=* a,\ b,\ c\ \text{are in AP} \iff 2b = a+c
= 1+2+3+\dots+n = \dfrac{n(n+1)}{2}
= 1+3+5+\dots+(2n-1)=n^2,\qquad 2+4+\dots+2n=n(n+1)
- Number of terms n = (l − a)/d + 1.
- If a term is given as a formula in n (for example aₙ = 3n + 7), then d is the coefficient of n.

## Triangles
# Basic results
=* \text{If } DE\parallel BC:\quad \dfrac{AD}{DB}=\dfrac{AE}{EC}\qquad \text{(Basic Proportionality Theorem)}
-* Similarity criteria: AA (or AAA), SSS (sides in the same ratio), SAS (one equal angle and the sides including it in the same ratio).
=* \dfrac{\text{ar}(\triangle ABC)}{\text{ar}(\triangle PQR)}=\left(\dfrac{AB}{PQ}\right)^2=\left(\dfrac{BC}{QR}\right)^2=\left(\dfrac{AC}{PR}\right)^2
- The ratio of areas also equals the square of the ratio of corresponding altitudes, medians and angle bisectors.
- The ratio of perimeters equals the ratio of corresponding sides.
# Pythagoras
=* (\text{Hypotenuse})^2=(\text{Base})^2+(\text{Perpendicular})^2
- Converse: if the square of the longest side equals the sum of squares of the other two, the triangle is right-angled.
- Common triples: (3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25).
= h^2 = p\times q \qquad (p,\ q = \text{segments of the hypotenuse})
# Exam tips
- Always name the similar triangles in the correct order of vertices.
- Write the reason for each step: "BPT", "AA similarity", "CPCT" or "Pythagoras".

## Coordinate Geometry
# Formulae
=* d = \sqrt{(x_2-x_1)^2+(y_2-y_1)^2}
= d = \sqrt{x^2+y^2}\qquad \text{(distance from the origin)}
=* \left(\dfrac{mx_2+nx_1}{m+n},\ \dfrac{my_2+ny_1}{m+n}\right)\qquad \text{(section formula, ratio } m:n\text{)}
=* \left(\dfrac{x_1+x_2}{2},\ \dfrac{y_1+y_2}{2}\right)\qquad \text{(mid-point)}
=* \text{Area of }\triangle=\dfrac{1}{2}\,\Bigl|\,x_1(y_2-y_3)+x_2(y_3-y_1)+x_3(y_1-y_2)\,\Bigr|
= \left(\dfrac{x_1+x_2+x_3}{3},\ \dfrac{y_1+y_2+y_3}{3}\right)\qquad \text{(centroid)}
# Applications
-* Three points are collinear if the area of the triangle formed is 0.
- Point P divides AB in the ratio k : 1. For the x-axis, k = −y₁/y₂. For the y-axis, k = −x₁/x₂.
- Point on x-axis: (x, 0). Point on y-axis: (0, y). Equidistant from A and B: set PA² = PB².
# Identifying shapes
| Shape | Test |
| Parallelogram | Diagonals bisect each other (same midpoint) |
| Rectangle | Opposite sides equal and diagonals equal |
| Rhombus | All four sides equal, diagonals unequal |
| Square | All sides equal and diagonals equal |
| Isosceles triangle | Two sides equal |

## Circles
# Tangent facts
- A tangent touches the circle at exactly one point (the point of contact).
-* The tangent at any point is perpendicular to the radius through the point of contact.
- From a point inside a circle: 0 tangents. On the circle: 1. Outside: 2.
-* Tangents drawn from an external point are equal in length.
- The centre lies on the bisector of the angle between two tangents from an external point.
- Tangents at the ends of a diameter are parallel.
# Formulae
=* \text{Length of tangent}=\sqrt{d^2-r^2}\qquad (d=\text{distance of the point from the centre})
= \angle\text{ between the tangents}+\angle\text{ at the centre by the chord of contact}=180^\circ
= AB+CD=AD+BC\qquad \text{(quadrilateral circumscribed about a circle)}
- Often used with Pythagoras in the right triangle formed by the centre, the point of contact and the external point.
- To prove: "tangent ⟂ radius" gives a 90° angle, "equal tangents" gives an isosceles triangle.

## Areas Related to Circles
# Basic formulae (θ in degrees)
=* C = 2\pi r,\qquad A = \pi r^2
=* \text{Arc length } l = \dfrac{\theta}{360^\circ}\times 2\pi r
=* \text{Area of sector}=\dfrac{\theta}{360^\circ}\times\pi r^2=\dfrac{1}{2}\,l\,r
=* \text{Area of segment}=\text{Area of sector}-\text{Area of triangle}
= \text{Area of ring}=\pi(R^2-r^2)
= \text{Perimeter of sector}=l+2r
# Triangle for a segment
= \theta=90^\circ:\quad \text{area of triangle}=\dfrac{1}{2}r^2
= \text{In general: area of }\triangle OAB=\dfrac{1}{2}\,r^2\sin\theta
= \theta=60^\circ:\quad \text{area of triangle}=\dfrac{\sqrt3}{4}\,r^2
= \theta=120^\circ:\quad \text{area of triangle}=\dfrac{\sqrt3}{4}\,r^2
= \text{Major segment}=\pi r^2-\text{minor segment}
# Moving objects and clocks
- Distance covered by a wheel in one turn = circumference. Number of turns = distance ÷ circumference.
- Minute hand turns 6° per minute and the hour hand 0.5° per minute (30° per hour).
- Use π = 22/7 when r is a multiple of 7 (unless the question says otherwise).
- Area of a combination (for example, square with circles cut out): add or subtract the areas.

## Surface Areas and Volumes
# Single solids
| Solid | Volume | Curved surface (CSA) | Total surface (TSA) |
| Cuboid | $lbh$ | $2h(l+b)$ | $2(lb+bh+hl)$ |
| Cube | $a^3$ | $4a^2$ | $6a^2$ |
| Cylinder | $\pi r^2 h$ | $2\pi r h$ | $2\pi r(r+h)$ |
| Cone | $\frac{1}{3}\pi r^2 h$ | $\pi r l$ | $\pi r(r+l)$ |
| Sphere | $\frac{4}{3}\pi r^3$ | $4\pi r^2$ | $4\pi r^2$ |
| Hemisphere | $\frac{2}{3}\pi r^3$ | $2\pi r^2$ | $3\pi r^2$ |
=* l=\sqrt{r^2+h^2}\qquad \text{(slant height of a cone)}
= \text{Diagonal of cuboid}=\sqrt{l^2+b^2+h^2},\qquad \text{diagonal of cube}=a\sqrt3
# Combined solids and conversion
- Volume of a combined solid = sum of the volumes. Surface area = sum of the visible curved and flat surfaces (do not count the faces that are joined).
-* When a solid is melted and recast, the volume stays the same.
=* \text{Number of small solids}=\dfrac{\text{Volume of the big solid}}{\text{Volume of one small solid}}
- Common combinations: cone on a hemisphere (toy), cylinder with hemispherical ends (capsule), cylinder with a conical top (tent).
- Liquid flowing through a pipe: volume = (area of cross-section) × (speed) × (time).
- Frustum of a cone has been removed from the recent CBSE syllabus. Check the syllabus PDF before spending time on it.

## Introduction to Trigonometry
# Ratios in a right triangle (angle θ)
=* \sin\theta=\dfrac{P}{H},\quad \cos\theta=\dfrac{B}{H},\quad \tan\theta=\dfrac{P}{B}\qquad (P=\text{perpendicular},\ B=\text{base},\ H=\text{hypotenuse})
= \operatorname{cosec}\theta=\dfrac{1}{\sin\theta},\quad \sec\theta=\dfrac{1}{\cos\theta},\quad \cot\theta=\dfrac{1}{\tan\theta}
= \tan\theta=\dfrac{\sin\theta}{\cos\theta},\qquad \cot\theta=\dfrac{\cos\theta}{\sin\theta}
# Identities
=* \sin^2\theta+\cos^2\theta=1
=* 1+\tan^2\theta=\sec^2\theta
=* 1+\cot^2\theta=\operatorname{cosec}^2\theta
# Values
| $\theta$ | $0^\circ$ | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ |
| $\sin$ | $0$ | $\frac{1}{2}$ | $\frac{1}{\sqrt2}$ | $\frac{\sqrt3}{2}$ | $1$ |
| $\cos$ | $1$ | $\frac{\sqrt3}{2}$ | $\frac{1}{\sqrt2}$ | $\frac{1}{2}$ | $0$ |
| $\tan$ | $0$ | $\frac{1}{\sqrt3}$ | $1$ | $\sqrt3$ | not defined |
| $\operatorname{cosec}$ | not defined | $2$ | $\sqrt2$ | $\frac{2}{\sqrt3}$ | $1$ |
| $\sec$ | $1$ | $\frac{2}{\sqrt3}$ | $\sqrt2$ | $2$ | not defined |
| $\cot$ | not defined | $\sqrt3$ | $1$ | $\frac{1}{\sqrt3}$ | $0$ |
# Complementary angles
=* \sin(90^\circ-\theta)=\cos\theta,\qquad \cos(90^\circ-\theta)=\sin\theta
=* \tan(90^\circ-\theta)=\cot\theta,\qquad \cot(90^\circ-\theta)=\tan\theta
= \sec(90^\circ-\theta)=\operatorname{cosec}\theta,\qquad \operatorname{cosec}(90^\circ-\theta)=\sec\theta
# Tips for proving identities
-* Start from the more complicated side. Convert everything to sin and cos.
- Use (sec θ − tan θ)(sec θ + tan θ) = 1 and a² − b² type factors.
- sin and cos are never greater than 1. sec and cosec are never less than 1.
- If one ratio is given, draw the right triangle, find the third side by Pythagoras, then read the others.

## Some Applications of Trigonometry
# Key terms
- Line of sight: the line from the eye to the object.
- Angle of elevation: angle between the horizontal and the line of sight when looking up.
- Angle of depression: angle between the horizontal and the line of sight when looking down.
- The angle of elevation of the top from the foot of the observer equals the angle of depression of the foot from the top.
# Method
=* \tan\theta=\dfrac{\text{height}}{\text{horizontal distance}}
= \sin\theta=\dfrac{\text{height}}{\text{line of sight}}
- Step 1: draw a neat figure and mark the right-angled triangle(s).
- Step 2: pick the ratio that connects the known and the unknown sides.
- Step 3: use the standard values and solve.
# Values to remember
=* \tan30^\circ=\dfrac{1}{\sqrt3},\qquad \tan45^\circ=1,\qquad \tan60^\circ=\sqrt3
= \sqrt2\approx1.414,\qquad \sqrt3\approx1.732
# Common types
- One building or tower with one angle. Two angles from two positions (take the distance as x and x + d, then equate).
- Two towers or building and tower (equal-height difference).
- Observer's eye height: subtract it from the total height.
- When something moves toward the base, the distance decreases but the height stays the same.

## Statistics
# Mean, median, mode of grouped data
=* \bar{x}=\dfrac{\sum f_i x_i}{\sum f_i}\qquad \text{(direct method)}
=* \bar{x}=a+\dfrac{\sum f_i d_i}{\sum f_i},\quad d_i=x_i-a\qquad \text{(assumed mean)}
=* \bar{x}=a+h\times\dfrac{\sum f_i u_i}{\sum f_i},\quad u_i=\dfrac{x_i-a}{h}\qquad \text{(step deviation)}
=* \text{Median}=l+\left(\dfrac{\frac{n}{2}-cf}{f}\right)\times h
=* \text{Mode}=l+\left(\dfrac{f_1-f_0}{2f_1-f_0-f_2}\right)\times h
=* \text{Mode}=3\,\text{Median}-2\,\text{Mean}
# Meaning of letters
- l = lower limit of the median or modal class. h = class size. n = Σf.
- cf = cumulative frequency of the class just before the median class. f = frequency of the median class.
- f₁ = frequency of the modal class, f₀ = frequency of the class before it, f₂ = frequency of the class after it.
- Class mark x = (upper limit + lower limit) / 2. Median class: the first class where cf is at least n/2.
- Modal class: the class with the highest frequency.
# Cumulative frequency graph (ogive)
- Less-than ogive: plot the upper limit against the less-than cf. More-than ogive: plot the lower limit against the more-than cf.
- The x-coordinate of the point where the two ogives cross is the median.
- If classes are inclusive (such as 10–19, 20–29), first make them continuous by subtracting 0.5 from lower limits and adding 0.5 to upper limits.

## Probability
# Basic formulae
=* P(E)=\dfrac{\text{Number of favourable outcomes}}{\text{Total number of outcomes}}
= 0\le P(E)\le 1
=* P(E)+P(\overline{E})=1\qquad (\overline{E}=\text{not }E)
-* Sure event: probability 1. Impossible event: probability 0.
- Sum of probabilities of all elementary events = 1.
# Sample spaces to remember
- One coin: 2 outcomes. Two coins: 4 outcomes (HH, HT, TH, TT). Three coins: 8 outcomes.
- One die: 6 outcomes. Two dice: 36 outcomes. Sum of 7 has 6 outcomes, sum of 2 or 12 has 1 outcome each, doublets 6.
- Pack of 52 cards: 26 red, 26 black, 4 suits of 13 each, 12 face cards, 4 aces, 4 kings.
- Letters: 26 in the English alphabet, 5 vowels, 21 consonants.
- Numbers from 1 to n: count primes, multiples or squares in the given range carefully (1 is not prime).
-* Leap year: 366 days = 52 weeks + 2 days. P(53 Sundays) = 2/7. Non-leap year: 1/7.
# Exam tips
- "Without replacement" means the total decreases after each draw. "With replacement" means it stays the same.
- Always simplify the fraction at the end.
`;
