---
subject: Chemistry II (ASC0305)
topic: "Chapter 1: Chemical Kinetics"
date: 28-12-2026
summary: How fast reactions go and why — rate laws, integrated rate equations, half-life, mechanisms, collision theory and the Arrhenius equation, with worked examples.
---

# Chapter 1: Chemical Kinetics

**Outline:** 1.1 Rate of Reaction · 1.2 Rate Law and Order of Reaction · 1.3 Finding the Rate Law from Initial Rates · 1.4 Integrated Rate Laws · 1.5 Half-Life · 1.6 Reaction Mechanisms · 1.7 Collision Theory · 1.8 Factors That Affect the Rate · 1.9 The Arrhenius Equation

> Some reactions finish in a blink and others take years. **Chemical kinetics** is the study of how fast reactions go. This chapter starts by measuring a rate, turns those measurements into a rate law, uses the rate law to predict concentrations and times, and then looks at the particles themselves to explain *why* the rate changes.

---

## 1.1 Rate of Reaction

The **rate of reaction** is the decrease in concentration of a reactant per unit time, or the increase in concentration of a product per unit time.

$$\text{Rate} = \frac{\text{change in concentration}}{\text{change in time}}$$

The unit is **M s⁻¹**, the same as mol L⁻¹ s⁻¹.

### Rate expression

For the general reaction $a\mathrm{A} + b\mathrm{B} \rightarrow c\mathrm{C} + d\mathrm{D}$:

$$\text{Rate} = -\frac{1}{a}\frac{\Delta[\mathrm{A}]}{\Delta t} = -\frac{1}{b}\frac{\Delta[\mathrm{B}]}{\Delta t} = \frac{1}{c}\frac{\Delta[\mathrm{C}]}{\Delta t} = \frac{1}{d}\frac{\Delta[\mathrm{D}]}{\Delta t}$$

- The **negative sign** shows that a reactant is being used up. It belongs in the expression only: a rate quoted as an answer is always **positive**.
- **[ ]** means concentration and **Δ** means "change in".
- **Watch the coefficients.** Dividing by them makes the rate the same whichever substance you follow.

> **Worked example 1.1:** For $\mathrm{2N_2O_5(g) \rightarrow 4NO_2(g) + O_2(g)}$, N₂O₅ disappears at $1.4 \times 10^{-4}$ M s⁻¹. Find the rates of formation of NO₂ and O₂.
>
> $$\frac{1}{2}\left(1.4 \times 10^{-4}\right) = \frac{1}{4}\frac{\Delta[\mathrm{NO_2}]}{\Delta t} = \frac{\Delta[\mathrm{O_2}]}{\Delta t}$$
>
> - NO₂ forms at $\frac{4}{2}(1.4 \times 10^{-4}) = \mathbf{2.8 \times 10^{-4}}$ **M s⁻¹**
> - O₂ forms at $\frac{1}{2}(1.4 \times 10^{-4}) = \mathbf{7.0 \times 10^{-5}}$ **M s⁻¹**

### Three ways to state a rate

| Type | What it means | How to find it |
|---|---|---|
| **Initial rate** | Rate at the very start, $t = 0$ | Slope of the tangent at $t = 0$ (the steepest) |
| **Instantaneous rate** | Rate at one particular moment | Slope of the tangent at that time |
| **Average rate** | Rate over a period of time | $\dfrac{\Delta[\ ]}{\Delta t}$ between two times |

![Concentration of N2O5 against time, with tangents at t = 0 and t = 400 s](images/chapter-1-rate-curve.png)

*The curve gets flatter as N₂O₅ is used up, so the rate falls with time.*

The same data as average rates. Notice that the rate keeps dropping:

| Time interval (s) | [N₂O₅] at start (M) | [N₂O₅] at end (M) | Average rate (M s⁻¹) |
|---|---|---|---|
| 0 to 100 | 0.0500 | 0.0435 | $6.5 \times 10^{-5}$ |
| 100 to 200 | 0.0435 | 0.0380 | $5.5 \times 10^{-5}$ |
| 200 to 300 | 0.0380 | 0.0330 | $5.0 \times 10^{-5}$ |
| 300 to 400 | 0.0330 | 0.0290 | $4.0 \times 10^{-5}$ |
| 400 to 500 | 0.0290 | 0.0260 | $3.0 \times 10^{-5}$ |
| 500 to 600 | 0.0260 | 0.0235 | $2.5 \times 10^{-5}$ |
| 600 to 700 | 0.0235 | 0.0215 | $2.0 \times 10^{-5}$ |

---

## 1.2 Rate Law and Order of Reaction

The **rate law** (rate equation) shows how the rate depends on the concentrations of the reactants, and of any catalyst:

$$\text{Rate} = k[\mathrm{A}]^x[\mathrm{B}]^y$$

- **k** is the **rate constant**. It changes only with temperature or a catalyst, not with concentration.
- **x** and **y** are the **orders** with respect to A and B. The **overall order** is $x + y$.
- Orders come from **experiment**. They are *not* the coefficients of the balanced equation.

### Zero, first and second order

![Rate against concentration for zero, first and second order](images/chapter-1-orders-compared.png)

| Order | Rate law | If [A] is doubled | If [A] is halved | Unit of k |
|---|---|---|---|---|
| **Zero** | Rate = k | No change | No change | M s⁻¹ |
| **First** | Rate = k[A] | Rate × 2 | Rate × ½ | s⁻¹ |
| **Second** | Rate = k[A]² or k[A][B] | Rate × 4, since 2² = 4 | Rate × ¼, since (½)² = ¼ | M⁻¹ s⁻¹ |

The "× 4" and "× ¼" apply to Rate = k[A]². For Rate = k[A][B], doubling only [A] just doubles the rate.

**Quick way to get the unit of k:** for overall order $n$, the unit is $\text{M}^{1-n}\ \text{s}^{-1}$. A third-order reaction therefore has k in M⁻² s⁻¹.

---

## 1.3 Finding the Rate Law from Initial Rates

**Method:**

1. Pick two experiments where only **one** reactant's concentration changes.
2. Divide one rate law by the other. Everything that stays the same cancels.
3. Solve for the order. Repeat for the other reactant.
4. Put any one experiment into the rate law to find **k**, with its unit.

> **Worked example 1.2:** For A(g) + B(g) → C(g) at 25 °C:
>
> | Experiment | [A] (M) | [B] (M) | Rate (M s⁻¹) |
> |---|---|---|---|
> | 1 | 0.10 | 0.10 | $4.0 \times 10^{-4}$ |
> | 2 | 0.20 | 0.30 | $8.0 \times 10^{-4}$ |
> | 3 | 0.10 | 0.20 | $4.0 \times 10^{-4}$ |
>
> **Order in B** (experiments 3 and 1): $2^y = \dfrac{4.0 \times 10^{-4}}{4.0 \times 10^{-4}} = 1$, so **y = 0**.
>
> **Order in A** (experiments 2 and 1): $(2^x)(3^0) = \dfrac{8.0 \times 10^{-4}}{4.0 \times 10^{-4}} = 2$, so **x = 1**.
>
> **Rate constant:** $k = \dfrac{4.0 \times 10^{-4}}{0.10} = 4.0 \times 10^{-3}\ \text{s}^{-1}$
>
> **Rate = (4.0 × 10⁻³ s⁻¹)[A]**

> **Worked example 1.3:** For $\mathrm{2NO(g) + 2H_2(g) \rightarrow N_2(g) + 2H_2O(g)}$:
>
> | Experiment | [NO] (M) | [H₂] (M) | Rate (M s⁻¹) |
> |---|---|---|---|
> | 1 | 0.20 | 0.10 | $1.0 \times 10^{-4}$ |
> | 2 | 0.20 | 0.30 | $9.0 \times 10^{-4}$ |
> | 3 | 0.30 | 0.10 | $1.0 \times 10^{-4}$ |
>
> **Order in NO** (3 and 1): $1.5^x = 1$, so **x = 0**. **Order in H₂** (2 and 1): $3^y = 9$, so **y = 2**.
>
> $$k = \frac{1.0 \times 10^{-4}}{(0.10)^2} = 1.0 \times 10^{-2}\ \text{M}^{-1}\ \text{s}^{-1}$$
>
> **Rate = k[H₂]²**. The coefficient of NO is 2, yet its order is 0: orders really must be measured.

---

## 1.4 Integrated Rate Laws

The **integrated rate law** links concentration and time. Use it to find how much is left after a certain time, or how long a change takes.

For $a\mathrm{A} \rightarrow$ products:

| Order | Integrated rate law | Straight-line plot | Slope |
|---|---|---|---|
| **Zero** | $[\mathrm{A}]_0 - [\mathrm{A}] = akt$ | [A] against t | $-ak$ |
| **First** | $\ln[\mathrm{A}]_0 - \ln[\mathrm{A}] = akt$ | ln [A] against t | $-ak$ |
| **Second** | $\dfrac{1}{[\mathrm{A}]} - \dfrac{1}{[\mathrm{A}]_0} = akt$ | 1/[A] against t | $+ak$ |

where $[\mathrm{A}]_0$ is the concentration at $t = 0$, $[\mathrm{A}]$ is the concentration at time $t$, $k$ is the rate constant and $a$ is the **coefficient of A** in the balanced equation.

![Straight-line plots for zero, first and second order](images/chapter-1-integrated-plots.png)

**How to tell the order from a graph:** plot all three. Only one gives a straight line, and that one is the order.

> **Do not forget *a*.** It matters when the coefficient is not 1. For $\mathrm{2N_2O_5 \rightarrow 4NO_2 + O_2}$, $a = 2$, so use $2kt$. Some books hide *a* inside k, so check how the question defines its rate constant.

---

## 1.5 Half-Life

The **half-life**, $t_{1/2}$, is the time needed for half of the reactant to be used up. In this course the focus is on **first-order** reactions:

$$t_{1/2} = \frac{\ln 2}{ak} = \frac{0.693}{ak}$$

There is no $[\mathrm{A}]_0$ in the formula, so the half-life of a first-order reaction **does not depend on the starting concentration**.

![First-order decay curve showing equal half-lives](images/chapter-1-half-life.png)

| Half-lives passed | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Fraction left | 1 | ½ | ¼ | ⅛ | 1/16 |
| % left | 100 | 50 | 25 | 12.5 | 6.25 |
| % decomposed | 0 | 50 | 75 | 87.5 | 93.75 |

> **Worked example 1.4:** $\mathrm{PCl_5(g) \rightarrow PCl_3(g) + Cl_2(g)}$ is first order with $k = 2.2 \times 10^{-5}$ s⁻¹ at 102 °C.
>
> **(a) Half-life:** $t_{1/2} = \dfrac{0.693}{2.2 \times 10^{-5}} = \mathbf{3.15 \times 10^{4}}$ **s**
>
> **(b) Time to fall from 0.50 M to 0.15 M:**
>
> $$\ln 0.50 - \ln 0.15 = (2.2 \times 10^{-5})\,t \quad\Rightarrow\quad t = 5.47 \times 10^{4}\ \text{s}$$

> **Quick example:** A first-order reaction has a half-life of 4.5 hours. When is it 87.5% decomposed? That leaves 12.5% = (½)³, so three half-lives: 3 × 4.5 = **13.5 hours**.

---

## 1.6 Reaction Mechanisms

A balanced equation shows only the start and the finish. The **mechanism** shows the route.

| Term | Meaning |
|---|---|
| **Reaction mechanism** | The collection of elementary steps that takes reactants to products |
| **Elementary step** | A single collision or molecular vibration that results in a chemical reaction |
| **Rate-determining step (RDS)** | The **slowest** step. It limits the speed of the whole reaction |
| **Intermediate** | **Formed** in one step, then **used up** in a later step |
| **Catalyst** | **Used** in one step, then **formed again** in a later step, in equal amounts |

Neither the catalyst nor the intermediate appears in the overall equation. To tell them apart, look at **which side of the arrow they show up on first**:

- **Catalyst:** reactant first, product later. You have to put it in at the start.
- **Intermediate:** product first, reactant later. The reaction makes it.

### Hydrogen peroxide with iodide ions

Decomposition of H₂O₂, catalysed by I⁻:

| Step | Equation | Speed |
|---|---|---|
| 1 | H₂O₂ + I⁻ → IO⁻ + H₂O | **Slow (RDS)** |
| 2 | IO⁻ + H₂O₂ → H₂O + O₂ + I⁻ | Fast |
| **Overall** | **2H₂O₂ → 2H₂O + O₂** | |

- **I⁻ is the catalyst:** used in step 1, returned in step 2.
- **IO⁻ (hypoiodite) is the intermediate:** made in step 1, used in step 2.
- **The rate law comes from the slowest step:** Rate = k[H₂O₂][I⁻]. This matches the experiment, so the mechanism is acceptable.

![Coloured foam pouring out of a beaker as hydrogen peroxide decomposes](https://commons.wikimedia.org/wiki/Special:FilePath/Elephant%27s%20toothpaste%20experiment%20with%20food%20coloring.jpg?width=600)

*"Elephant's toothpaste": hydrogen peroxide decomposing quickly with a catalyst, with soap trapping the oxygen as foam. Image by Passavitch, Wikimedia Commons (CC BY-SA 4.0).*

### Reading the energy diagram

![Energy diagram of the two-step decomposition of hydrogen peroxide](images/chapter-1-two-step-mechanism.png)

- Two steps means **two peaks** (transition states) with a **valley** between them (the intermediate).
- The slow step has the **larger activation energy**, measured from the level where that step *starts*. A larger $E_a$ means a **smaller k**.

### Two more mechanisms to know

**Example A:** $\mathrm{2NO_2(g) + F_2(g) \rightarrow 2NO_2F(g)}$, with experimental rate = k[NO₂][F₂]

- Step 1 (slow): NO₂ + F₂ → NO₂F + F
- Step 2 (fast): F + NO₂ → NO₂F
- The **fluorine atom, F**, is the intermediate.

**Example B:** $\mathrm{NO_2(g) + CO(g) \rightarrow NO(g) + CO_2(g)}$, with experimental rate = k[NO₂]²

- Step 1 (slow): NO₂ + NO₂ → NO₃ + NO
- Step 2 (fast): NO₃ + CO → NO₂ + CO₂
- **NO₃** is the intermediate. CO is not in the rate law because it reacts only after the slow step.

> **Note on the slides:** the lecture calls these intermediates "fluoride ion" and "nitrate ion". In these mechanisms they are the neutral F atom and the neutral NO₃ molecule, with no charge.

---

## 1.7 Collision Theory

Particles must meet three conditions before they react:

1. They must **collide**.
2. They must collide in the **correct orientation**.
3. They must have at least a minimum kinetic energy, called the **activation energy**, $E_a$, which is enough to break bonds so that new ones can form.

A collision that meets all three is an **effective collision**: it actually forms product.

![Effective and ineffective collisions between Cl and ClNO](images/chapter-1-collision-theory.png)

*Example: Cl + ClNO → Cl₂ + NO. A **head-on** collision with the right atom works. A **glancing** hit, or a hit on the wrong end, does not.*

---

## 1.8 Factors That Affect the Rate

### Concentration (or pressure, for gases)

![Few particles and many particles in the same volume](images/chapter-1-concentration-collisions.png)

Higher concentration means **more particles per unit volume**, so there are more collisions each second and more *effective* collisions each second. The rate rises. The value of **k does not change**.

### Temperature

At a higher temperature, particles have **greater kinetic energy**. They move faster, collide more often, and hit harder. Most importantly, a **larger fraction** of them has energy equal to or above $E_a$.

![Maxwell-Boltzmann distribution at two temperatures](images/chapter-1-maxwell-temperature.png)

*At the higher temperature the curve is lower, broader and shifted to the right. The shaded area beyond $E_a$ grows, but $E_a$ itself does not move.*

### Catalyst

A **catalyst** speeds up a reaction without being used up. It gives the reaction a **new pathway with a lower activation energy**, so more particles can pass the barrier.

![Energy profile with and without a catalyst](images/chapter-1-energy-catalyst.png)

![Effect of a catalyst on the Maxwell-Boltzmann distribution](images/chapter-1-maxwell-catalyst.png)

- A catalyst **does not** change ΔH, the reactants or the products.
- It **does not** increase the kinetic energy of the particles. Only temperature does that.

| Type | Meaning | Example |
|---|---|---|
| **Homogeneous** | Same phase as the reactants | Sulphuric acid in a solution reaction |
| **Heterogeneous** | Different phase from the reactants, often a solid | Nickel oxide or platinum solid with gases |

### Summary of the three factors

| Change | Collisions per second | Fraction with energy ≥ $E_a$ | $E_a$ | k |
|---|---|---|---|---|
| Higher concentration | More | Same | Same | Same |
| Higher temperature | More | **Larger** | Same | **Larger** |
| Add a catalyst | Same | **Larger** | **Lower** | **Larger** |

---

## 1.9 The Arrhenius Equation

The **Arrhenius equation** links the rate constant to temperature and activation energy:

$$k = Ae^{-E_a/RT} \qquad\text{or}\qquad \ln k = -\frac{E_a}{RT} + \ln A$$

- **A** is the frequency (pre-exponential) factor.
- **R** is the gas constant, 8.314 J mol⁻¹ K⁻¹.
- **T** must be in **kelvin** and **$E_a$** must be in **joules** per mole.

So **k increases when T increases, when A increases, or when $E_a$ decreases**.

![Arrhenius plot of ln k against 1/T](images/chapter-1-arrhenius-plot.png)

### Two temperatures

When you know k at one temperature:

$$\ln\frac{k_2}{k_1} = \frac{E_a}{R}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)$$

> **Worked example 1.5:** $k_1 = 7$ M⁻¹ s⁻¹ at 370 K and $E_a = 900$ kJ mol⁻¹. Find k at 310 K.
>
> $$\ln\frac{k_2}{7} = \frac{900\,000}{8.314}\left(\frac{1}{370} - \frac{1}{310}\right) = -56.6$$
>
> $$k_2 = 1.79 \times 10^{-24}\ \text{M}^{-1}\ \text{s}^{-1}$$
>
> A drop of 60 K almost stops the reaction, because $E_a$ is so large.

> **Worked example 1.6:** $k = 7$ M⁻¹ s⁻¹ at 389 K and $E_a = 600$ kJ mol⁻¹. At what temperature is k = 15 M⁻¹ s⁻¹?
>
> $$\ln\frac{15}{7} = \frac{600\,000}{8.314}\left(\frac{1}{389} - \frac{1}{T_2}\right) \quad\Rightarrow\quad T_2 = 390.6\ \text{K}$$

> **Extra example:** $k = 2.50 \times 10^{-3}$ at 500 °C and $E_a = 42.5$ kJ mol⁻¹. Find k at 650 °C.
>
> Convert first: $T_1 = 773$ K, $T_2 = 923$ K, $E_a = 42\,500$ J mol⁻¹.
>
> $$\ln\frac{k_2}{2.50 \times 10^{-3}} = \frac{42\,500}{8.314}\left(\frac{1}{773} - \frac{1}{923}\right) = 1.07 \quad\Rightarrow\quad k_2 = 7.32 \times 10^{-3}$$

---

## Common Mistakes

- Using the balanced equation's coefficients as the orders in the rate law.
- Leaving a negative sign in the final rate.
- Forgetting to divide or multiply by the coefficients when comparing rates of different substances.
- Forgetting the unit of k, or giving the wrong one.
- Leaving temperature in °C or $E_a$ in kJ in the Arrhenius equation.
- Mixing up "% left" and "% decomposed".
- Saying a catalyst gives particles more energy. It lowers the barrier instead.

---

## Summary

- **Rate** is the change in concentration per unit time. Divide by the coefficient so that every substance gives the same rate.
- **Rate law:** Rate = k[A]ˣ[B]ʸ. Orders come from experiment, usually by the **initial rates method**.
- Doubling [A] multiplies the rate by 1, 2 or 4 for **zero, first and second order**.
- **Integrated rate laws** link concentration and time. The straight-line plots are [A], ln [A] and 1/[A] against time.
- **First-order half-life** is 0.693/ak and does not depend on the starting concentration.
- In a **mechanism**, the slowest step is the RDS and gives the rate law. Catalysts are used then returned, while intermediates are made then used.
- **Effective collisions** need contact, correct orientation and energy of at least $E_a$.
- **Concentration, temperature and catalysts** change the rate for different reasons. Only a catalyst lowers $E_a$.
- **Arrhenius equation:** k rises with temperature and falls as $E_a$ rises. Use kelvin and joules.
