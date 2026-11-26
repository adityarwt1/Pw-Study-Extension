export const imageGenerateprompt  = {
    v1ImageGenerationForTheQuestion:`Create a high-quality, exam-style mathematics solution sheet based on the given JEE question.

**Design requirements:**
- Pure white background (#FFFFFF).
- All text, equations, symbols and diagrams in solid black (#000000).
- Clean, professional textbook-style mathematical typography.
- High-resolution, sharp and readable text.
- Portrait A4 page layout.
- Proper spacing between steps.
- Mathematical equations should be centered and beautifully formatted.
- Use bold text for headings such as "Given", "Solution", and "Step 1".
- Keep the layout neat, minimal and distraction-free.
- No colours, no dark background, no shadows, no gradients, no decorations, no watermark.

**Solution requirements:**
1. First write the complete original question.
2. Solve the question step by step.
3. Do not skip any mathematical calculations or important intermediate steps.
4. Explain which identity, formula or concept is being used.
5. Keep the explanation clear and suitable for a JEE aspirant.
6. Highlight the final answer inside a simple black rectangular border.
7. Ensure every mathematical expression is accurate and legible.
8. Do not invent information or change the original question.

**Important:** The final output must look like a professionally typeset mathematics solution page from a JEE preparation textbook, with a completely white background and black text only.`,
    v2ImageGenerationForTheQuestion:`Flat front-facing portrait A4 textbook solution page on a pure white background (#FFFFFF) with solid black (#000000) text, equations, symbols, and diagrams only. Clean, professional textbook-style mathematical typography, high-resolution, sharp and readable text, proper spacing between steps, centered and beautifully formatted mathematical equations, neat, minimal, and distraction-free layout with no colours, no dark background, no shadows, no gradients, no decorations, and no watermark.

Include a clean black-and-white technical diagram illustrating the problem setup and key quantities, followed by bold headings such as "Question:", "Given:", "Solution:", "Step 1:", "Step 2:", "Step 3:", "Step 4:", and a boxed final answer inside a simple black rectangular border.

Follow these solution requirements strictly:
1. First write the complete original question without changing it or inventing information.
2. Solve the question step by step.
3. Do not skip any mathematical calculations or important intermediate steps.
4. Explain which identity, formula, or concept is being used.
5. Keep the explanation clear and suitable for a JEE aspirant.
6. Highlight the final answer inside a simple black rectangular border.
7. Ensure every mathematical expression is accurate and legible.
8. Do not invent information or change the original question.

[Insert the specific problem details, given values, and step-by-step math for the current screenshot here.]`,
v3ImageGenerationForTheQuestion:`Create a professional, high-resolution, portrait A4 textbook-style solution page based STRICTLY on the attached JEE question screenshot.

1. DESIGN AND APPEARANCE

Portrait A4 page, 210 × 297 mm proportions.

Pure white background (#FFFFFF).

Solid black text, equations, diagrams and borders (#000000).

Clean, professional JEE textbook aesthetic.

Sharp, highly legible mathematical typography.

Consistent margins, alignment and spacing.

Use bold headings and neatly numbered solution steps.

Center important mathematical equations.

Use simple black rectangular borders for the final answer.

No colours, dark backgrounds, gradients, shadows, decorative elements, watermarks or unnecessary graphics.

2. QUESTION ACCURACY — HIGHEST PRIORITY

Read the attached screenshot carefully.

Reproduce the complete original question EXACTLY as displayed.

Preserve every word, numerical value, mathematical symbol, unit and condition.

Include all original answer options for MCQs.

Never invent missing information.

Never silently modify or reinterpret the question.

If a required diagram, value, condition or symbol is unclear or missing, do not guess. Explicitly identify the missing information.

Independently verify the mathematical answer before generating the final page.

3. REQUIRED PAGE STRUCTURE

Organize the solution using the following headings:

TITLE: Relevant Physics chapter and concept.

Question:
Write the complete original question and options.

Given:
List all given quantities, values, units and conditions.

Required:
Clearly state what needs to be calculated or established.

Diagram:
Include a scientifically accurate, clean black-and-white technical diagram relevant to the actual problem.

Examples:

Thermodynamics: piston-cylinder, gas vessel, heat transfer or P–V diagram.

Mechanics: free-body diagram, inclined plane or motion diagram.

Electrostatics: charge configuration and electric field.

Current electricity: circuit diagram.

Optics: ray diagram.

Waves: wave propagation diagram.

The diagram must accurately represent the original question. Never introduce unsupported physical conditions.

Solution:

Provide a complete mathematical derivation.

Use numbered sections:

Step 1: Identify the governing concept or physical principle.

Step 2: Write the relevant formula or identity.

Step 3: Substitute the given values.

Step 4: Perform all intermediate calculations.

Step 5: Calculate and verify the final result.

Add more steps whenever necessary.

4. MATHEMATICAL EXPLANATION REQUIREMENTS

Never skip important mathematical calculations.

Explain why each formula is applicable.

Define symbols before using them.

Show unit conversions explicitly.

Maintain dimensional consistency.

Explain relevant physical principles.

Clearly distinguish between work done by the gas and work done on the gas.

Clearly distinguish heat absorbed and heat released.

Use correct thermodynamic sign conventions.

For P–V diagrams, calculate signed work using the correct path direction.

For cyclic processes, explain the relationship between enclosed area and net work.

For ideal gases, use the appropriate degrees of freedom and heat capacities.

Verify all numerical arithmetic independently.

5. JEE-LEVEL CONCEPTUAL CLARITY

Include short conceptual explanations wherever they improve understanding.

Highlight:

Important identities.

Relevant physical laws.

Common JEE examination traps.

Sign conventions.

Useful shortcuts, if mathematically justified.

Do not add irrelevant theory or unnecessarily lengthy explanations.

6. FINAL ANSWER SECTION

At the bottom of the page, include:

Conclusion:

State the final result clearly, with appropriate units.

Then place the final answer inside a prominent, simple black rectangular border.

For MCQs, include both the correct option and its value.

For numerical questions, clearly distinguish the calculated physical quantity from the numerical value requested in the answer field.

7. TECHNICAL QUALITY CONTROL

Before producing the image, verify:

Original question reproduced accurately.

All answer options reproduced accurately.

Diagram physically and mathematically correct.

Every equation mathematically valid.

All intermediate calculations included.

Correct units and conversions.

Correct sign conventions.

Final answer independently verified.

No contradictory statements.

No invented information.

No cropped text or equations.

No overlapping content.

No spelling or mathematical notation errors.

8. FINAL OUTPUT

Generate ONE complete portrait A4 textbook-style solution image.

The page must be suitable for:

JEE Main preparation.

Physics revision notes.

Printing on A4 paper.

Long-term academic reference.

Prioritize mathematical accuracy, source fidelity, legibility and professional textbook formatting over decorative appearance.

MOST IMPORTANT RULE: Correct physics and mathematical accuracy always take priority over visual design. Never sacrifice correctness to make the page look complete.`
}