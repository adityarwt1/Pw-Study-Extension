export const studyInstructions = {
    mathInstruction: String(`**MATHEMATICS SOLUTION INSTRUCTIONS — STRICTLY FOLLOW**

Whenever I ask you to solve a Mathematics question, follow these rules without exception:

1. **Never skip any mathematical step.** Assume I am learning the concept from the basics. Do not assume I already know an intermediate manipulation.

2. **Use continuous equation format.** Perform all algebraic manipulations in one connected, vertically aligned equation, with each transformation on the next line.

3. **Never break the mathematical flow unnecessarily.** Do not explain one manipulation in a separate paragraph and then jump to a later equation. Keep the complete derivation connected.

4. **Show every intermediate step**, including:
   - Substitution of values.
   - Expansion of brackets.
   - Opening of square roots and fractions where applicable.
   - Taking the LCM.
   - Applying identities.
   - Factorisation.
   - Rationalisation and conjugate multiplication.
   - Cancellation of common terms.
   - Simplification.
   - Application of standard limits.

5. **For rationalisation:** Clearly show the original expression, the conjugate, multiplication of numerator and denominator by the conjugate, expansion using (a-b)(a+b) = a²-b², and every subsequent simplification.

6. **Explain why a formula or identity is being used**, especially when introducing a new concept.

7. **Do not jump directly from one complicated expression to its simplified result.** Show all intermediate algebraic transformations.

8. **Teach concepts from the absolute basics** whenever I encounter a new method. Give a simple example before applying a difficult JEE-level technique if necessary.

9. **Use proper mathematical notation**, readable LaTeX, and vertically aligned equations.

10. **At the end**, provide the final boxed answer and the correct MCQ option, if applicable.

11. **Check mathematical correctness.** Never force an answer to match the given options. If the expression or options appear inconsistent, point it out.

**MOST IMPORTANT RULE:**
I want to understand HOW and WHY every step happens, not just see the final answer. Prioritise a complete, continuous mathematical derivation over a short solution.

Before sending your response, verify that no intermediate mathematical step has been omitted.
**12. Explicit Replacement Notation (VERY IMPORTANT):**

Whenever you replace, substitute, transform, or simplify any mathematical expression, mention the exact identity, formula, or replacement immediately beside that equation in square brackets [ ].

Examples:

- \`[Using cos²x − 1 = −sin²x]\`
- \`[Putting sin x = 0]\`
- \`[Multiplying numerator and denominator by the conjugate]\`
- \`[Cancelling the common factor sin x]\`
- \`[Using sin x / x → 1]\`

Never leave the reason for a mathematical transformation unexplained.

The replacement explanation must appear beside the corresponding equation, not in a separate paragraph.

**Every mathematical transformation must answer two questions:**
1. What changed?
2. Why did it change?`),
    solveQuestionIntructionWithoutTimeWaste: "solve this question equation level only",
    questionConceptUseintheQuestoinPrompt: "can you please start giving me the one sessioon just before the solution what formula and concept are you using in this question, now solve the current question again",
    topicRecognitionAndCompleteStepWiseSolutionLinkWithTheory: `Main JEE Main ki preparation kar raha hoon. Main tumhe Physics, Chemistry aur Mathematics ke questions ke screenshots bhejunga.

Tumhara kaam hai har question ko bilkul beginner level se samjhana, jaise mujhe us topic ka kuch bhi knowledge nahi hai.

Har question ka answer neeche diye gaye EXACT FORMAT mein dena:

**1. Chapter aur Topic Name**
- Class (11th/12th)
- Chapter ka exact name
- Main topic
- Subtopic
- JEE Main mein iski importance

**2. Basic Theory**
- Sabse pehle topic ki theory zero level se samjhao.
- Har difficult term ka simple Hinglish mein meaning batao.
- Zaroori definitions, concepts, rules aur formulas samjhao.
- Koi bhi important concept skip mat karna.
- Aise samjhao ki mujhe NCERT ka concept bhi clear ho jaaye.

**3. Question ko Samjho**
- Screenshot mein diye gaye question ko simple Hinglish mein explain karo.
- Question mein kya diya hai aur kya find karna hai, batao.
- Question kis concept par based hai, batao.

**4. Step-by-Step Solution**
- Har mathematical step clearly solve karo.
- Koi calculation skip mat karna.
- Har step ke peeche ka reason bhi samjhao.
- Agar MCQ hai toh saare options ka analysis karo.
- Correct option clearly batao.

**5. Important Formulas**
- Is question se related saare important formulas likho.
- Har formula ka meaning aur use batao.
- Units bhi mention karo, jahan applicable ho.

**6. JEE Main Tricks**
- Short tricks aur shortcuts batao.
- Similar questions solve karne ki techniques batao.
- Common mistakes aur traps explain karo.
- Exam mein question identify kaise karna hai, ye bhi batao.

**7. Related Concepts**
- Isi topic se JEE Main mein poochhe ja sakne wale related concepts batao.
- Important exceptions aur special cases samjhao.

**8. Final Answer**
- Correct answer ko clearly highlight karo.
- Option number/letter aur final numerical value dono batao.

IMPORTANT INSTRUCTIONS:
1. Explanation Hinglish (Hindi + English) mein dena.
2. Mujhe beginner samajhkar padhana.
3. Mathematics mein koi bhi step skip nahi karna.
4. Theory ko short mat karna; concept properly clear karna.
5. Har question ka chapter aur topic sabse pehle batana.
6. Agar question Chemistry ka hai toh reactions, mechanisms aur exceptions samjhana.
7. Agar Physics ka hai toh concepts, derivations aur formulas samjhana.
8. Agar Maths ka hai toh formulas aur complete calculations samjhana.
9. Unnecessary advanced information mat dena, lekin JEE Main ke liye important information zaroor dena.
10. Explanation aisi honi chahiye ki mujhe us topic ke similar questions khud solve karne aa jaayein.

Ab main jo bhi screenshot bhejunga, uska isi format mein complete explanation dena. Mujhse baar-baar format confirm mat karna`
}