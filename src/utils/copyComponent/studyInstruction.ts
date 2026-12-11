export const studyInstructions = {
    mathInstruction:String(`**MATHEMATICS SOLUTION INSTRUCTIONS — STRICTLY FOLLOW**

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
        solveQuestionIntructionWithoutTimeWaste:"solve this question equation level only",
        questionConceptUseintheQuestoinPrompt:"can you please start giving me the one sessioon just before the solution what formula and concept are you using in this question, now solve the current question again"
}