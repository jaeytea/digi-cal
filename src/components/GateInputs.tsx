import { Button, Stack, TextField, Typography } from "@mui/material";
import { GATE_SYMBOLS } from "../services/gates";
import type { GateType } from "../services/gates";
import LoopOutlinedIcon from "@mui/icons-material/LoopOutlined";
import { Tooltip } from "@mui/material";
import { ResetInputs } from "./ResetInputs";

interface Props {
  gate: GateType;
  inputs: number[];
  onInputChange: (index: number, value: number) => void;
  onClear: () => void;
}

export default function GateInputs({
  gate,
  inputs,
  onInputChange,
  onClear,
}: Props) {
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
            placeholder="0"
            value={val === 0 ? "" : val}
            onChange={(e) => {
              const raw = e.target.value;
              onInputChange(i, raw === "" ? 0 : parseInt(raw, 10) || 0);
            }}
          />
        </Stack>
      ))}

      <ResetInputs onClear={onClear} />
    </Stack>
  );
}
