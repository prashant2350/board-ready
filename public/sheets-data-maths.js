(window.SHEETRAW = window.SHEETRAW || {}).maths = String.raw`
## Real Numbers
# Primes, HCF and LCM
=* n=p_1^{a}\,p_2^{b}\,p_3^{c}\cdots :: Fundamental Theorem of Arithmetic: every composite number has a unique prime factorisation, apart from order.
= \text{HCF} :: Product of the smallest powers of the common primes.
= \text{LCM} :: Product of the greatest powers of all primes.
=* \text{HCF}(a,b)\times\text{LCM}(a,b)=ab :: For two numbers only.
= \text{LCM}(a,b)=\dfrac{ab}{\text{HCF}(a,b)}
= \text{LCM}(p,q,r)= :: $\dfrac{pqr\cdot\text{HCF}(p,q,r)}{\text{HCF}(p,q)\,\text{HCF}(q,r)\,\text{HCF}(p,r)}$
- Co-primes: HCF = 1, so LCM = their product. HCF always divides LCM.
# Irrational numbers
= p\mid a^2 \Rightarrow p\mid a :: p is prime, a is a positive integer.
- $\sqrt{p}$ is irrational for every prime p.
- Rational ± irrational = irrational. Non-zero rational × or ÷ irrational = irrational.
# Extra: not in current NCERT
= a=bq+r,\ \ 0\le r<b :: Euclid's division lemma.
= \dfrac{p}{q}\ \text{terminates if}\ q=2^m5^n :: p/q in lowest terms; otherwise the decimal repeats.

## Polynomials
# Forms and zeroes
= ax+b:\ \ x=-\dfrac{b}{a}
= p(x)=ax^2+bx+c :: a ≠ 0. k is a zero if p(k) = 0.
=* \alpha+\beta=-\dfrac{b}{a}
=* \alpha\beta=\dfrac{c}{a}
=* p(x)=k\,(x^2-Sx+P) :: S = sum of zeroes, P = product of zeroes, k ≠ 0.
# Cubic ax³ + bx² + cx + d
= \alpha+\beta+\gamma=-\dfrac{b}{a}
= \alpha\beta+\beta\gamma+\gamma\alpha=\dfrac{c}{a}
= \alpha\beta\gamma=-\dfrac{d}{a}
# Expressions in α and β
=* \alpha^2+\beta^2=(\alpha+\beta)^2-2\alpha\beta
= (\alpha-\beta)^2=(\alpha+\beta)^2-4\alpha\beta
= \alpha^3+\beta^3= :: $(\alpha+\beta)^3-3\alpha\beta(\alpha+\beta)$
= \alpha^3-\beta^3= :: $(\alpha-\beta)^3+3\alpha\beta(\alpha-\beta)$
= \alpha^4+\beta^4= :: $(\alpha^2+\beta^2)^2-2(\alpha\beta)^2$
= \alpha^2\beta+\alpha\beta^2=\alpha\beta(\alpha+\beta)
= \dfrac1\alpha+\dfrac1\beta=\dfrac{\alpha+\beta}{\alpha\beta}
= \dfrac\alpha\beta+\dfrac\beta\alpha=\dfrac{\alpha^2+\beta^2}{\alpha\beta}
# Algebraic identities
= (a+b)^2=a^2+2ab+b^2
= (a-b)^2=a^2-2ab+b^2
= a^2-b^2=(a-b)(a+b)
= (x+a)(x+b)= :: $x^2+(a+b)x+ab$
= (a+b+c)^2= :: $a^2+b^2+c^2+2ab+2bc+2ca$
= (a+b)^3= :: $a^3+b^3+3ab(a+b)$
= (a-b)^3= :: $a^3-b^3-3ab(a-b)$
= a^3+b^3= :: $(a+b)(a^2-ab+b^2)$
= a^3-b^3= :: $(a-b)(a^2+ab+b^2)$
# Graphs
- A polynomial of degree n has at most n zeroes: the points where its graph meets the x-axis.
- Parabola opens up if a > 0 and down if a < 0.
# Extra: not in current NCERT
= p(x)=g(x)\,q(x)+r(x) :: Division algorithm: r(x) = 0 or deg r < deg g.

## Pair of Linear Equations in Two Variables
# General form
= \begin{gathered}a_1x+b_1y+c_1=0\\a_2x+b_2y+c_2=0\end{gathered}
# Conditions
=* \dfrac{a_1}{a_2}\ne\dfrac{b_1}{b_2} :: Intersecting lines, one solution, consistent.
=* \dfrac{a_1}{a_2}=\dfrac{b_1}{b_2}=\dfrac{c_1}{c_2} :: Coincident lines, infinitely many solutions, consistent (dependent).
=* \dfrac{a_1}{a_2}=\dfrac{b_1}{b_2}\ne\dfrac{c_1}{c_2} :: Parallel lines, no solution, inconsistent.
- Algebraic methods: substitution and elimination.
# Word problems
= \text{Two-digit number}=10x+y :: Reversed number = 10y + x.
= \text{Downstream}=u+v :: Upstream = u − v (u: boat speed, v: stream speed).
= \text{Speed}=\dfrac{\text{Distance}}{\text{Time}}
= \angle A+\angle C=180^\circ :: Opposite angles of a cyclic quadrilateral.
= \angle A+\angle B+\angle C=180^\circ
# Extra: not in current NCERT
= \dfrac{x}{b_1c_2-b_2c_1} :: Cross multiplication: this equals $\dfrac{y}{c_1a_2-c_2a_1}=\dfrac{1}{a_1b_2-a_2b_1}$

## Quadratic Equations
# Standard form and roots
= ax^2+bx+c=0,\ \ a\ne0
=* x=\dfrac{-b\pm\sqrt{b^2-4ac}}{2a}
=* D=b^2-4ac
=* D>\,0 :: Two distinct real roots.
=* D=\,0 :: Two equal real roots, each $-\dfrac{b}{2a}$.
=* D<\,0 :: No real roots.
= D\ge0 :: Condition for real roots.
# Sum, product and forming
=* \alpha+\beta=-\dfrac{b}{a}
=* \alpha\beta=\dfrac{c}{a}
= x^2-(\alpha+\beta)x+\alpha\beta=0 :: Equation with roots α and β.
= |\alpha-\beta|=\dfrac{\sqrt D}{|a|}
= a(x-\alpha)(x-\beta)=0
# Special cases
= c=a :: Roots are reciprocals of each other.
= b=0 :: Roots are equal and opposite (if real).
= c=0 :: One root is 0.
= a+b+c=0 :: Roots are 1 and c/a.
# Word problems
= \dfrac{d}{u-v}-\dfrac{d}{u+v} :: Time difference, upstream and downstream.
= \dfrac1x+\dfrac1y=\dfrac1T :: Work or pipes: x and y are times alone, T together.
- Reject a negative value for length, age, time or count.
# Extra: not in current NCERT
= \left(x+\dfrac{b}{2a}\right)^2=\dfrac{D}{4a^2} :: Completing the square.

## Arithmetic Progressions
# Basics
=* d=a_{n+1}-a_n
= a,\ a+d,\ a+2d,\ \dots
=* a_n=a+(n-1)d
= n=\dfrac{l-a}{d}+1 :: Number of terms.
= d=\dfrac{a_p-a_q}{p-q}
= l-(n-1)d :: n-th term from the end.
# Sum
=* S_n=\dfrac n2\,[2a+(n-1)d]
=* S_n=\dfrac n2\,(a+l)
=* a_n=S_n-S_{n-1}
= a_1=S_1
= d=S_2-2S_1
# Special sums
= \sum n=\dfrac{n(n+1)}{2}
= 1+3+\dots+(2n-1)=n^2
= 2+4+\dots+2n=n(n+1)
# Choosing terms
=* 2b=a+c :: a, b, c are in AP. Arithmetic mean b = (a + c)/2.
- 3 terms: a − d, a, a + d. 4 terms: a − 3d, a − d, a + d, a + 3d. 5 terms: a − 2d, a − d, a, a + d, a + 2d.

## Triangles
# Basic Proportionality Theorem
=* DE\parallel BC\Rightarrow\dfrac{AD}{DB}=\dfrac{AE}{EC}
= \dfrac{AD}{AB}=\dfrac{AE}{AC}=\dfrac{DE}{BC}
=* \dfrac{AD}{DB}=\dfrac{AE}{EC}\Rightarrow DE\parallel BC :: Converse of BPT.
# Similarity
= \triangle ABC\sim\triangle PQR :: Means ∠A = ∠P, ∠B = ∠Q, ∠C = ∠R.
= \dfrac{AB}{PQ}=\dfrac{BC}{QR}=\dfrac{CA}{RP}
-* Criteria: AA (AAA), SSS (proportional sides), SAS (equal angle between proportional sides).
= \dfrac{\text{Perimeter}_1}{\text{Perimeter}_2}=\dfrac{AB}{PQ} :: Corresponding medians, altitudes and angle bisectors are in the same ratio.
# Useful results
= MP\parallel\text{bases} :: Line through mid-point of one side, parallel to another, bisects the third.
= \dfrac{AO}{OC}=\dfrac{BO}{OD} :: Diagonals of a trapezium (AB ∥ DC) meeting at O.
= \angle A+\angle B+\angle C=180^\circ
# Extra: not in current NCERT
= \dfrac{\text{ar}_1}{\text{ar}_2}=\left(\dfrac{AB}{PQ}\right)^2 :: Areas of similar triangles.
= H^2=P^2+B^2 :: Pythagoras theorem (still needed in other chapters).
= BD^2=AD\cdot DC :: BD is the altitude on the hypotenuse AC.

## Coordinate Geometry
# Distance
=* \sqrt{(x_2-x_1)^2+(y_2-y_1)^2}
= OP=\sqrt{x^2+y^2} :: Distance from the origin.
= |x_2-x_1|,\ \ |y_2-y_1| :: Horizontal and vertical segments.
= AB+BC=AC :: A, B, C are collinear.
= PA^2=PB^2 :: P is equidistant from A and B.
# Section formula (ratio m : n)
=* x=\dfrac{mx_2+nx_1}{m+n}
=* y=\dfrac{my_2+ny_1}{m+n}
= \left(\dfrac{kx_2+x_1}{k+1},\ \dfrac{ky_2+y_1}{k+1}\right) :: Ratio k : 1.
=* \left(\dfrac{x_1+x_2}{2},\ \dfrac{y_1+y_2}{2}\right) :: Mid-point.
= k=-\dfrac{y_1}{y_2} :: Ratio in which the x-axis divides AB.
= k=-\dfrac{x_1}{x_2} :: Ratio in which the y-axis divides AB.
- Trisection points divide AB in the ratios 1 : 2 and 2 : 1.
= \left(\dfrac{\sum x}{3},\ \dfrac{\sum y}{3}\right) :: Centroid of a triangle.
- Points: (x, 0) on the x-axis, (0, y) on the y-axis.
# Identifying shapes
- Parallelogram: diagonals share a mid-point. Rectangle: also equal diagonals.
- Rhombus: four equal sides. Square: four equal sides and equal diagonals.
# Extra: not in current NCERT
= \tfrac12\,\big|x_1(y_2-y_3)+ :: $x_2(y_3-y_1)+x_3(y_1-y_2)\big|$ gives the area of a triangle; 0 means collinear.

## Circles
# Tangents
=* OP\perp AB :: Radius is perpendicular to the tangent AB at point of contact P.
=* PA=PB :: Tangents from an external point P.
=* PA=\sqrt{OP^2-r^2}
= \angle APB+\angle AOB=180^\circ
= \angle APO=\angle BPO
= \angle APB=2\,\angle OAB
= AB+CD=AD+BC :: Quadrilateral circumscribing a circle.
= \angle AOB+\angle COD=180^\circ :: Sides of that quadrilateral subtend supplementary angles at the centre.
= AB=2\sqrt{R^2-r^2} :: Chord of the larger of two concentric circles touching the smaller.
= r=\dfrac{a+b-c}{2} :: Incircle of a right triangle with hypotenuse c.
= r=\dfrac{\text{Area}}{s},\ \ s=\dfrac{a+b+c}{2}
- Tangents from a point: inside 0, on the circle 1, outside 2. Tangents at the ends of a diameter are parallel.

## Areas Related to Circles
# Circle
= d=2r
=* C=2\pi r=\pi d
=* A=\pi r^2
= \text{Semicircle area}=\dfrac{\pi r^2}{2}
= \text{Semicircle perimeter}=\pi r+2r
= \text{Quadrant area}=\dfrac{\pi r^2}{4}
= \text{Quadrant perimeter}=\dfrac{\pi r}{2}+2r
= \text{Ring}=\pi(R^2-r^2)
# Arc, sector, segment (θ in degrees)
=* l=\dfrac{\theta}{360}\times2\pi r
=* \text{Sector}=\dfrac{\theta}{360}\times\pi r^2
= \text{Sector}=\dfrac12\,lr
= \text{Sector perimeter}=2r+l
= \text{Major sector}=\dfrac{360-\theta}{360}\,\pi r^2
=* \text{Segment}=\text{Sector}-\triangle OAB
= \triangle OAB=\dfrac12r^2\sin\theta
= \theta=60^\circ:\ \triangle=\dfrac{\sqrt3}{4}r^2
= \theta=90^\circ:\ \triangle=\dfrac12r^2
= \theta=120^\circ:\ \triangle=\dfrac{\sqrt3}{4}r^2
= \text{Major segment}=\pi r^2-\text{minor}
= \text{Chord}=2r\sin\dfrac{\theta}{2}
# Wheels and clocks
= n=\dfrac{\text{Distance}}{2\pi r} :: Number of revolutions.
- Minute hand: 6° per minute. Hour hand: 0.5° per minute.
# Figures used in shaded areas
= \text{Square}=a^2,\ \ \text{diagonal}=a\sqrt2
= \text{Rectangle}=lb
= \text{Equilateral }\triangle=\dfrac{\sqrt3}{4}a^2
= \triangle=\dfrac12\times\text{base}\times\text{height}

## Surface Areas and Volumes
# Cuboid and cube
= V=lbh
= \text{CSA}=2h(l+b)
= \text{TSA}=2(lb+bh+hl)
= \text{Diagonal}=\sqrt{l^2+b^2+h^2}
= \text{Cube: }V=a^3
= \text{CSA}=4a^2,\ \ \text{TSA}=6a^2
= \text{Cube diagonal}=a\sqrt3
# Cylinder
=* V=\pi r^2h
=* \text{CSA}=2\pi rh
= \text{TSA}=2\pi r(r+h)
# Cone
=* l=\sqrt{r^2+h^2}
=* V=\dfrac13\pi r^2h
=* \text{CSA}=\pi rl
= \text{TSA}=\pi r(l+r)
# Sphere and hemisphere
=* \text{Sphere }V=\dfrac43\pi r^3
=* \text{Sphere area}=4\pi r^2
=* \text{Hemisphere }V=\dfrac23\pi r^3
= \text{Hemisphere CSA}=2\pi r^2
= \text{Hemisphere TSA}=3\pi r^2
# Hollow solids
= \text{Cylinder }V=\pi h(R^2-r^2)
= \text{Cylinder CSA}=2\pi h(R+r)
= \text{Cylinder TSA}= :: $2\pi h(R+r)+2\pi(R^2-r^2)$
= \text{Shell }V=\dfrac43\pi(R^3-r^3)
= \text{Hemi-shell }V=\dfrac23\pi(R^3-r^3)
# Combined solids
- Volume: add (or subtract) the volumes. Surface area: add only the visible surfaces.
= \text{Toy: }\pi rl+2\pi r^2 :: Cone on a hemisphere (surface area).
= \text{Capsule: }2\pi rh+4\pi r^2 :: Cylinder with two hemispherical ends.
= \text{Tent: }2\pi rh+\pi rl :: Cylinder with a conical top, without floor.
# Conversions and flow
=* n=\dfrac{\text{Big volume}}{\text{Small volume}} :: Melting and recasting keeps volume the same.
= V=\text{Area}\times\text{speed}\times\text{time} :: Water flowing through a pipe.
= 1\,\text{m}^3=1000\,\text{L} :: 1 L = 1000 cm³. 1 m² = 10000 cm².
# Extra: not in current NCERT
= V=\dfrac{\pi h}{3}(R^2+r^2+Rr) :: Frustum of a cone.
= l=\sqrt{h^2+(R-r)^2}
= \text{CSA}=\pi l(R+r)
= \text{TSA}=\pi l(R+r)+\pi(R^2+r^2)

## Introduction to Trigonometry
# Ratios (P perpendicular, B base, H hypotenuse)
=* \sin\theta=\dfrac PH,\ \ \cos\theta=\dfrac BH
=* \tan\theta=\dfrac PB,\ \ \cot\theta=\dfrac BP
= \sec\theta=\dfrac HB,\ \ \text{cosec}\,\theta=\dfrac HP
# Reciprocal and quotient
= \sin\theta\cdot\text{cosec}\,\theta=1
= \cos\theta\cdot\sec\theta=1
= \tan\theta\cdot\cot\theta=1
= \tan\theta=\dfrac{\sin\theta}{\cos\theta}
= \cot\theta=\dfrac{\cos\theta}{\sin\theta}
# Identities
=* \sin^2\theta+\cos^2\theta=1
= \sin^2\theta=1-\cos^2\theta
= \cos^2\theta=1-\sin^2\theta
=* \sec^2\theta-\tan^2\theta=1
= 1+\tan^2\theta=\sec^2\theta
=* \text{cosec}^2\theta-\cot^2\theta=1
= 1+\cot^2\theta=\text{cosec}^2\theta
= \sec\theta-\tan\theta=\dfrac{1}{\sec\theta+\tan\theta}
= \text{cosec}\,\theta-\cot\theta= :: $\dfrac{1}{\text{cosec}\,\theta+\cot\theta}$
# Standard values
| θ | 0° | 30° | 45° | 60° | 90° |
| sin | $0$ | $\frac12$ | $\frac{1}{\sqrt2}$ | $\frac{\sqrt3}{2}$ | $1$ |
| cos | $1$ | $\frac{\sqrt3}{2}$ | $\frac{1}{\sqrt2}$ | $\frac12$ | $0$ |
| tan | $0$ | $\frac{1}{\sqrt3}$ | $1$ | $\sqrt3$ | ND |
| cosec | ND | $2$ | $\sqrt2$ | $\frac{2}{\sqrt3}$ | $1$ |
| sec | $1$ | $\frac{2}{\sqrt3}$ | $\sqrt2$ | $2$ | ND |
| cot | ND | $\sqrt3$ | $1$ | $\frac{1}{\sqrt3}$ | $0$ |
- ND = not defined. For 0° ≤ θ ≤ 90°, sin increases and cos decreases.
# Extra: not in current NCERT
= \sin(90^\circ-\theta)=\cos\theta
= \cos(90^\circ-\theta)=\sin\theta
= \tan(90^\circ-\theta)=\cot\theta
= \cot(90^\circ-\theta)=\tan\theta
= \sec(90^\circ-\theta)=\text{cosec}\,\theta
= \text{cosec}(90^\circ-\theta)=\sec\theta

## Some Applications of Trigonometry
# Ratios to use
=* \tan\theta=\dfrac{\text{Height}}{\text{Distance}}
= \sin\theta=\dfrac{\text{Height}}{\text{Line of sight}}
= \cos\theta=\dfrac{\text{Distance}}{\text{Line of sight}}
= \text{Elevation}=\text{Depression} :: Alternate angles between two horizontals.
# Shortcut results (check with a figure)
= d=h(\cot\alpha-\cot\beta) :: Distance between two points on the same side, angles α < β.
= d=h(\cot\alpha+\cot\beta) :: Points on opposite sides of the tower.
= h=\dfrac{d}{\cot\alpha-\cot\beta}
= h=\sqrt{ab} :: Angles from distances a and b are complementary.
= H=h+\text{observer's height}
= \text{Speed}=\dfrac{\text{Distance}}{\text{Time}}
# Values
= \tan30^\circ=\dfrac{1}{\sqrt3}
= \tan45^\circ=1,\ \ \tan60^\circ=\sqrt3
= \sqrt2\approx1.414,\ \ \sqrt3\approx1.732
- In board answers, show the figure and the ratio steps; do not quote shortcut results directly.

## Statistics
# Mean
= \bar x=\dfrac{\sum x}{n} :: Ungrouped data.
= x_i=\dfrac{\text{upper}+\text{lower}}{2} :: Class mark.
=* \bar x=\dfrac{\sum f_ix_i}{\sum f_i} :: Direct method.
=* \bar x=a+\dfrac{\sum f_id_i}{\sum f_i} :: Assumed mean, dᵢ = xᵢ − a.
=* \bar x=a+h\,\dfrac{\sum f_iu_i}{\sum f_i} :: Step deviation, uᵢ = (xᵢ − a)/h.
= \bar x=\dfrac{n_1\bar x_1+n_2\bar x_2}{n_1+n_2} :: Combined mean.
= \sum(x_i-\bar x)=0
# Median
=* l+\left(\dfrac{\frac n2-cf}{f}\right)h :: Median of grouped data. l: lower limit, cf: cumulative frequency before the median class, f: its frequency.
= \dfrac{n+1}{2}\ \text{th term} :: Ungrouped, n odd.
= \text{Mean of}\ \tfrac n2,\ \tfrac n2+1 :: Ungrouped, n even: average of these two terms.
# Mode
=* l+\left(\dfrac{f_1-f_0}{2f_1-f_0-f_2}\right)h :: Mode. f₁: modal class, f₀: class before, f₂: class after.
# Relation and class size
=* \text{Mode}=3\,\text{Median}-2\,\text{Mean}
= h=\text{upper limit}-\text{lower limit}
= \text{Range}=\text{Max}-\text{Min}
- Make classes like 10–19, 20–29 continuous by taking 0.5 off lower limits and adding 0.5 to upper limits.
# Extra: not in current NCERT
= \text{Ogives meet at}\ x=\text{Median} :: Less-than and more-than cumulative frequency curves.

## Probability
# Formulae
=* P(E)=\dfrac{\text{Favourable}}{\text{Total outcomes}} :: For equally likely outcomes.
= 0\le P(E)\le1
=* P(E)+P(\bar E)=1
= P(\bar E)=1-P(E)
= P(\text{sure})=1,\ \ P(\text{impossible})=0
= \sum P(\text{elementary events})=1
= P(\text{at least one})=1-P(\text{none})
# Counts to remember
= \text{Coins: }2^n\ \text{outcomes}
= \text{Dice: }6^n\ \text{outcomes}
- Two dice, sums 2 to 12: 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1 ways. Doublets: 6.
- Cards: 52 = 26 red + 26 black; 4 suits of 13; 12 face cards; 4 aces.
- Non-leap year: P(53 Sundays) = 1/7. Leap year: 2/7.
- Without replacement, the total goes down after each draw.
`;
