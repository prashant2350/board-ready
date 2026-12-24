(window.SHEETRAW = window.SHEETRAW || {}).maths = `
## Real Numbers
# Key results
= Euclid's division lemma: a = bq + r, where 0 ≤ r < b
= HCF(a, b) × LCM(a, b) = a × b   (true for two numbers only)
- Fundamental Theorem of Arithmetic: every composite number is a product of primes, and this product is unique apart from the order.
- HCF = product of the smallest powers of the common primes. LCM = product of the greatest powers of all primes.
- HCF always divides LCM. Co-prime numbers have HCF = 1, so their LCM is their product.
# Irrational numbers
- √2, √3, √5 and numbers like 3 + 2√5 are irrational.
- Rational + irrational = irrational. Non-zero rational × irrational = irrational.
- Proof pattern: assume it is p/q in lowest terms, show p and q share a factor, so it is a contradiction.
# Decimal expansions
= p/q in lowest terms terminates if q = 2ᵐ × 5ⁿ
- If q has any other prime factor, the decimal is non-terminating and repeating.
# Exam tips
- Use prime factorisation for HCF and LCM questions of 2 or 3 numbers.
- Word problems (for example "largest number that divides ... leaving remainders") need HCF of (number − remainder). "Smallest number / meeting again" needs LCM.

## Polynomials
# Zeroes and coefficients
= Quadratic ax² + bx + c:  α + β = −b/a,  αβ = c/a
= Cubic ax³ + bx² + cx + d:  α + β + γ = −b/a;  αβ + βγ + γα = c/a;  αβγ = −d/a
= Polynomial with given zeroes: x² − (sum)x + (product)
# Useful identities
= α² + β² = (α + β)² − 2αβ
= (α − β)² = (α + β)² − 4αβ
= 1/α + 1/β = (α + β)/αβ
= α³ + β³ = (α + β)³ − 3αβ(α + β)
# Graphs
- Zeroes are the x-coordinates where the graph cuts the x-axis. A polynomial of degree n has at most n zeroes.
- A quadratic graph is a parabola: opens upward if a > 0, downward if a < 0. It cuts the x-axis at 2, 1 or 0 points.
- A cubic graph cuts the x-axis at most 3 times (at least once).
- Linear polynomial has 1 zero: −b/a.
# Division algorithm
= p(x) = g(x) × q(x) + r(x),  degree of r(x) < degree of g(x)

## Pair of Linear Equations in Two Variables
# Conditions for a1x + b1y + c1 = 0 and a2x + b2y + c2 = 0
| Condition | Lines | Solutions | Type |
| a1/a2 ≠ b1/b2 | Intersect | Exactly one | Consistent |
| a1/a2 = b1/b2 = c1/c2 | Coincide | Infinitely many | Consistent (dependent) |
| a1/a2 = b1/b2 ≠ c1/c2 | Parallel | None | Inconsistent |
# Methods
- Substitution, elimination and graphical method are all required.
= Cross multiplication: x/(b1c2 − b2c1) = y/(c1a2 − c2a1) = 1/(a1b2 − a2b1)
# Word problem set-ups
= Two-digit number: 10x + y. Reversed number: 10y + x
= Speed in water: downstream = u + v, upstream = u − v
= Distance = Speed × Time
- Fractions: let the fraction be x/y. Ages: use "x years ago / after y years". Cost problems: pair the two purchases.
- Check the answer in both equations.

## Quadratic Equations
# Solving ax² + bx + c = 0 (a ≠ 0)
= Quadratic formula: x = [−b ± √(b² − 4ac)] / 2a
= Discriminant D = b² − 4ac
| D | Roots |
| D > 0 | Two distinct real roots |
| D = 0 | Two equal real roots, x = −b/2a |
| D < 0 | No real roots |
- Methods: factorisation (split the middle term), completing the square, quadratic formula.
= Sum of roots = −b/a, product of roots = c/a
= Completing the square: x² + bx = (x + b/2)² − (b/2)²
# Word problems
- Typical types: consecutive integers or numbers, product of ages, speed and time (a train or boat), area of rectangle or triangle, work and time.
- Reject negative or fractional answers when the quantity is a length, age, time or count.
- Always write "Let the ... be x" and form the equation before solving.

## Arithmetic Progressions
# Formulae
= nth term: aₙ = a + (n − 1)d
= Sum of n terms: Sₙ = (n/2)[2a + (n − 1)d]
= Sum when last term l is known: Sₙ = (n/2)(a + l)
= Common difference: d = a₂ − a₁ = aₙ₊₁ − aₙ
= aₙ = Sₙ − Sₙ₋₁
= nth term from the end = l − (n − 1)d
# Handy results
- Three terms in AP: a − d, a, a + d. Four terms: a − 3d, a − d, a + d, a + 3d.
= Three numbers a, b, c are in AP if 2b = a + c
= Sum of first n natural numbers = n(n + 1)/2
= Sum of first n odd numbers = n²; first n even numbers = n(n + 1)
- Number of terms n = (l − a)/d + 1.
- If a term is given as a formula in n (for example aₙ = 3n + 7), then d is the coefficient of n.

## Triangles
# Basic results
= Basic Proportionality Theorem (Thales): if DE ∥ BC, then AD/DB = AE/EC (converse is also true)
- Similarity criteria: AA (or AAA), SSS (sides in the same ratio), SAS (one equal angle and the sides including it in the same ratio).
= Area of similar triangles: Area(ΔABC)/Area(ΔPQR) = (AB/PQ)² = (BC/QR)² = (AC/PR)²
- The ratio of areas also equals the square of the ratio of corresponding altitudes, medians and angle bisectors.
- The ratio of perimeters equals the ratio of corresponding sides.
# Pythagoras
= In a right-angled triangle: (Hypotenuse)² = (Base)² + (Perpendicular)²
- Converse: if the square of the longest side equals the sum of squares of the other two, the triangle is right-angled.
- Common triples: (3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25).
= Altitude on the hypotenuse of a right triangle: h² = p × q (p and q are the segments of the hypotenuse)
# Exam tips
- Always name the similar triangles in the correct order of vertices.
- Write the reason for each step: "BPT", "AA similarity", "CPCT" or "Pythagoras".

## Coordinate Geometry
# Formulae
= Distance: d = √[(x₂ − x₁)² + (y₂ − y₁)²]
= Distance from the origin: √(x² + y²)
= Section formula (internal, ratio m : n): ( (mx₂ + nx₁)/(m + n) , (my₂ + ny₁)/(m + n) )
= Mid-point: ( (x₁ + x₂)/2 , (y₁ + y₂)/2 )
= Area of triangle = ½ |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|
= Centroid: ( (x₁ + x₂ + x₃)/3 , (y₁ + y₂ + y₃)/3 )
# Applications
- Three points are collinear if the area of the triangle formed is 0.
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
- The tangent at any point is perpendicular to the radius through the point of contact.
- From a point inside a circle: 0 tangents. On the circle: 1. Outside: 2.
- Tangents drawn from an external point are equal in length.
- The centre lies on the bisector of the angle between two tangents from an external point.
- Tangents at the ends of a diameter are parallel.
# Formulae
= Length of tangent from a point at distance d from the centre: √(d² − r²)
= Angle between two tangents + angle subtended at the centre by the chord of contact = 180°
= For a quadrilateral circumscribed about a circle: AB + CD = AD + BC
- Often used with Pythagoras in the right triangle formed by the centre, the point of contact and the external point.
- To prove: "tangent ⟂ radius" gives a 90° angle, "equal tangents" gives an isosceles triangle.

## Areas Related to Circles
# Basic formulae (θ in degrees)
= Circumference = 2πr;  Area = πr²
= Length of arc = (θ/360°) × 2πr
= Area of sector = (θ/360°) × πr²  = ½ × l × r
= Area of segment = Area of sector − Area of triangle
= Area of ring (annulus) = π(R² − r²)
= Perimeter of sector = l + 2r
# Triangle for a segment
= Angle 90°: triangle area = ½r²
= Angle 60° (equilateral): (√3/4) r²
= Angle 120°: triangle area = (√3/4) r²
= Major segment = πr² − minor segment
# Moving objects and clocks
- Distance covered by a wheel in one turn = circumference. Number of turns = distance ÷ circumference.
- Minute hand turns 6° per minute and the hour hand 0.5° per minute (30° per hour).
- Use π = 22/7 when r is a multiple of 7 (unless the question says otherwise).
- Area of a combination (for example, square with circles cut out): add or subtract the areas.

## Surface Areas and Volumes
# Single solids
| Solid | Volume | Curved surface (CSA) | Total surface (TSA) |
| Cuboid | lbh | 2h(l + b) | 2(lb + bh + hl) |
| Cube | a³ | 4a² | 6a² |
| Cylinder | πr²h | 2πrh | 2πr(r + h) |
| Cone | ⅓πr²h | πrl | πr(r + l) |
| Sphere | 4/3 πr³ | 4πr² | 4πr² |
| Hemisphere | 2/3 πr³ | 2πr² | 3πr² |
= Slant height of cone: l = √(r² + h²)
= Diagonal of cuboid = √(l² + b² + h²); diagonal of cube = a√3
# Combined solids and conversion
- Volume of a combined solid = sum of the volumes. Surface area = sum of the visible curved and flat surfaces (do not count the faces that are joined).
- When a solid is melted and recast, the volume stays the same.
= Number of small solids = Volume of the big solid ÷ Volume of one small solid
- Common combinations: cone on a hemisphere (toy), cylinder with hemispherical ends (capsule), cylinder with a conical top (tent).
- Liquid flowing through a pipe: volume = (area of cross-section) × (speed) × (time).
- Frustum of a cone has been removed from the recent CBSE syllabus. Check the syllabus PDF before spending time on it.

## Introduction to Trigonometry
# Ratios in a right triangle (angle θ)
= sin θ = Perpendicular/Hypotenuse;  cos θ = Base/Hypotenuse;  tan θ = Perpendicular/Base
= cosec θ = 1/sin θ;  sec θ = 1/cos θ;  cot θ = 1/tan θ
= tan θ = sin θ / cos θ;  cot θ = cos θ / sin θ
# Identities
= sin²θ + cos²θ = 1
= 1 + tan²θ = sec²θ
= 1 + cot²θ = cosec²θ
# Values
| θ | 0° | 30° | 45° | 60° | 90° |
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | not defined |
| cosec | not defined | 2 | √2 | 2/√3 | 1 |
| sec | 1 | 2/√3 | √2 | 2 | not defined |
| cot | not defined | √3 | 1 | 1/√3 | 0 |
# Complementary angles
= sin(90° − θ) = cos θ;  cos(90° − θ) = sin θ
= tan(90° − θ) = cot θ;  cot(90° − θ) = tan θ
= sec(90° − θ) = cosec θ;  cosec(90° − θ) = sec θ
# Tips for proving identities
- Start from the more complicated side. Convert everything to sin and cos.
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
= tan θ = height / horizontal distance
= sin θ = height / line of sight (hypotenuse)
- Step 1: draw a neat figure and mark the right-angled triangle(s).
- Step 2: pick the ratio that connects the known and the unknown sides.
- Step 3: use the standard values and solve.
# Values to remember
= tan 30° = 1/√3,  tan 45° = 1,  tan 60° = √3
= √2 ≈ 1.414,  √3 ≈ 1.732 (use the value given in the question)
# Common types
- One building or tower with one angle. Two angles from two positions (take the distance as x and x + d, then equate).
- Two towers or building and tower (equal-height difference).
- Observer's eye height: subtract it from the total height.
- When something moves toward the base, the distance decreases but the height stays the same.

## Statistics
# Mean, median, mode of grouped data
= Direct method: Mean x̄ = Σfx / Σf
= Assumed mean method: x̄ = a + (Σfd / Σf), where d = x − a
= Step deviation: x̄ = a + h × (Σfu / Σf), where u = (x − a)/h
= Median = l + [ (n/2 − cf) / f ] × h
= Mode = l + [ (f₁ − f₀) / (2f₁ − f₀ − f₂) ] × h
= Empirical relation: Mode = 3 Median − 2 Mean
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
= P(E) = Number of favourable outcomes / Total number of outcomes
= 0 ≤ P(E) ≤ 1
= P(E) + P(not E) = 1
- Sure event: probability 1. Impossible event: probability 0.
- Sum of probabilities of all elementary events = 1.
# Sample spaces to remember
- One coin: 2 outcomes. Two coins: 4 outcomes (HH, HT, TH, TT). Three coins: 8 outcomes.
- One die: 6 outcomes. Two dice: 36 outcomes. Sum of 7 has 6 outcomes, sum of 2 or 12 has 1 outcome each, doublets 6.
- Pack of 52 cards: 26 red, 26 black, 4 suits of 13 each, 12 face cards, 4 aces, 4 kings.
- Letters: 26 in the English alphabet, 5 vowels, 21 consonants.
- Numbers from 1 to n: count primes, multiples or squares in the given range carefully (1 is not prime).
- Leap year: 366 days = 52 weeks + 2 days. P(53 Sundays) = 2/7. Non-leap year: 1/7.
# Exam tips
- "Without replacement" means the total decreases after each draw. "With replacement" means it stays the same.
- Always simplify the fraction at the end.
`;
