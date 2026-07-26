import { useState } from "react";
import {
  Container,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  ToggleButtonGroup,
  ToggleButton,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Paper,
  Stack,
  type SelectChangeEvent,
} from "@mui/material";
import {
  type GateType,
  GATE_SYMBOLS,
  GATES_REQUIRING_SINGLE_INPUT,
} from "../services/gates";
import { GATE_DESCRIPTIONS, generateTruthTable } from "../services/truthTable";

const GATES: GateType[] = ["AND", "OR", "XOR", "NAND", "NOR", "XNOR", "NOT"];

export function TruthTable() {
  const [gate, setGate] = useState<GateType>("AND");
  const [numInputs, setNumInputs] = useState<2 | 3 | 4>(2);

  const isUnary = GATES_REQUIRING_SINGLE_INPUT.includes(gate);
  const effectiveNumInputs = isUnary ? 1 : numInputs;
  const rows = generateTruthTable(gate, effectiveNumInputs);

  return (
    <Container maxWidth="sm" sx={{ py: 6 }}>
      <Typography variant="h4" gutterBottom>
        Logic Gate Theory & Truth Tables
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Pick a gate to see how it behaves across every possible input
        combination.
      </Typography>

      <Stack spacing={3}>
        <FormControl size="small" sx={{ minWidth: 120 }}>
          <InputLabel id="theory-gate-label">Gate</InputLabel>
          <Select
            labelId="theory-gate-label"
            value={gate}
            label="Gate"
            onChange={(e: SelectChangeEvent) =>
              setGate(e.target.value as GateType)
            }
          >
            {GATES.map((g) => (
              <MenuItem key={g} value={g}>
                {g}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <ToggleButtonGroup
          value={numInputs}
          exclusive
          disabled={isUnary}
          onChange={(_, next) => next !== null && setNumInputs(next)}
          size="small"
        >
          <ToggleButton value={2}>2 Inputs</ToggleButton>
          <ToggleButton value={3}>3 Inputs</ToggleButton>
          <ToggleButton value={4}>4 Inputs</ToggleButton>
        </ToggleButtonGroup>

        <Typography variant="body1">
          <strong>{gate}</strong> ({GATE_SYMBOLS[gate]}) —{" "}
          {GATE_DESCRIPTIONS[gate]}
        </Typography>

        <Paper elevation={2} sx={{ p: 2, overflowX: "auto" }}>
          <Table size="small">
            <TableHead>
              <TableRow>
                {Array.from({ length: effectiveNumInputs }, (_, i) => (
                  <TableCell key={i} align="center">
                    <strong>In {i + 1}</strong>
                  </TableCell>
                ))}
                <TableCell align="center">
                  <strong>Output</strong>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row, i) => (
                <TableRow key={i}>
                  {row.inputs.map((val, j) => (
                    <TableCell key={j} align="center">
                      {val}
                    </TableCell>
                  ))}
                  <TableCell align="center">
                    <strong>{row.output}</strong>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>
      </Stack>
    </Container>
  );
}
