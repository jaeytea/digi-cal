export type GateType = "AND" | "OR" | "XOR" | "NAND" | "NOR" | "XNOR" | "NOT";

export type BitWidth = 4 | 8 | 16;

export function maskToBitWidth(value: number, bitWidth: BitWidth): number {
  const mask = (1 << bitWidth) - 1; // e.g. 8-bit -> 0xFF, 4-bit -> 0xF
  return value & mask;
}

export function evaluateGate(
  gate: GateType,
  inputs: number[],
  bitWidth: BitWidth,
): number {
  let result: number;
  switch (gate) {
    case "AND":
      result = inputs.reduce((a, b) => a & b);
      break;
    case "OR":
      result = inputs.reduce((a, b) => a | b);
      break;
    case "XOR":
      result = inputs.reduce((a, b) => a ^ b);
      break;
    case "NAND":
      result = ~inputs.reduce((a, b) => a & b);
      break;
    case "NOR":
      result = ~inputs.reduce((a, b) => a | b);
      break;
    case "XNOR":
      result = ~inputs.reduce((a, b) => a ^ b);
      break;
    case "NOT":
      result = ~inputs[0];
      break;
  }
  return maskToBitWidth(result, bitWidth);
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

export const GATES_REQUIRING_SINGLE_INPUT: GateType[] = ["NOT"];
