import { evaluateGate, type GateType } from "./gates";

export const GATE_DESCRIPTIONS: Record<GateType, string> = {
  AND: "Output is 1 only if all inputs are 1.",
  OR: "Output is 1 if at least one input is 1.",
  XOR: "Output is 1 if an odd number of inputs are 1.",
  NAND: "Output is the negation of AND — 0 only if all inputs are 1.",
  NOR: "Output is the negation of OR — 1 only if all inputs are 0.",
  XNOR: "Output is the negation of XOR — 1 if an even number of inputs are 1.",
  NOT: "Flips a single input — 1 becomes 0, 0 becomes 1.",
};

export function generateTruthTable(
  gate: GateType,
  numInputs: number,
): { inputs: number[]; output: number }[] {
  const rows: { inputs: number[]; output: number }[] = [];
  const totalCombinations = 2 ** numInputs;

  for (let i = 0; i < totalCombinations; i++) {
    const inputs = Array.from(
      { length: numInputs },
      (_, bit) => (i >> (numInputs - 1 - bit)) & 1,
    );
    const output = evaluateGate(gate, inputs, 4); // small bit-width is fine, 0/1 only
    rows.push({ inputs, output });
  }

  return rows;
}
