import { Stack, TextField, Typography } from "@mui/material";
import { GATE_SYMBOLS } from "../services/gates";
import type { GateType } from "../services/gates";

interface Props {
  gate: GateType;
  inputs: number[];
  onInputChange: (index: number, value: number) => void;
}

export default function GateInputs({ gate, inputs, onInputChange }: Props) {
  if (gate === "NOT") {
    return (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography variant="h5">{GATE_SYMBOLS.NOT}</Typography>
        <TextField
          type="number"
          size="small"
          value={inputs[0]}
          onChange={(e) => onInputChange(0, parseInt(e.target.value, 10) || 0)}
        />
      </Stack>
    );
  }

  return (
    <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
      {inputs.map((val, i) => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center" }}
          key={i}
        >
          {i > 0 && <Typography variant="h5">{GATE_SYMBOLS[gate]}</Typography>}
          <TextField
            type="number"
            size="small"
            sx={{ width: 80 }}
            value={val}
            onChange={(e) =>
              onInputChange(i, parseInt(e.target.value, 10) || 0)
            }
          />
        </Stack>
      ))}
    </Stack>
  );
}
