export type GateType = "AND" | "OR" | "XOR" | "NAND" | "NOR" | "XNOR" | "NOT";

export function evaluateGate(gate: GateType, inputs: boolean[]): boolean {
  switch (gate) {
    case "AND":
      return inputs.every((v) => v);
    case "OR":
      return inputs.some((v) => v);
    case "XOR":
      return inputs.filter((v) => v).length % 2 === 1;
    case "NAND":
      return !inputs.every((v) => v);
    case "NOR":
      return !inputs.some((v) => v);
    case "XNOR":
      return inputs.filter((v) => v).length % 2 === 0;
    case "NOT":
      return !inputs[0];
  }
}

export const GATE_SYMBOLS: Record<GateType, string> = {
  AND: "·",
  OR: "+",
  XOR: "⊕",
  NAND: "⊼",
  NOR: "⊽",
  XNOR: "⊙",
  NOT: "¬",
};
