import { useEffect, useState } from "react";
import { evaluateGate, type GateType } from "../services/gates";
import type { BitWidth } from "../services/gates";
import {
  ToggleButtonGroup,
  ToggleButton,
  Typography,
  Paper,
  Stack,
  Box,
} from "@mui/material";
import { FormControl, Select, MenuItem } from "@mui/material";

import type { SelectChangeEvent } from "@mui/material";
import BitWidthSelect from "../components/BitWidthSelect";
import GateInputs from "../components/GateInputs";
import { Container } from "@mui/material";
// import { Box } from "lucide-react";
import Return from "../components/Return";

const GATES: GateType[] = ["AND", "OR", "XOR", "NAND", "NOR", "XNOR", "NOT"];

export function GateCal() {
  const [numInputs, setNumInputs] = useState<2 | 3 | 4>(2);
  const [gate, setGate] = useState<GateType>("AND");
  const [inputs, setInputs] = useState<number[]>([0, 0]);
  const [bitWidth, setBitWidth] = useState<BitWidth>(8);

  const result = evaluateGate(gate, inputs, bitWidth);

  useEffect(() => {
    setInputs((prev) => {
      const next = [...prev];
      while (next.length < numInputs) next.push(0);
      return next.slice(0, numInputs);
    });
  }, [numInputs]);

  const handleInputChange = (index: number, value: number) => {
    setInputs((prev) => prev.map((v, i) => (i === index ? value : v)));
  };
  const handleInpClr = () => {
    setInputs(Array(numInputs).fill(0));
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
      <Return />
      <Container maxWidth="sm" sx={{ width: "80%", mt: -6 }}>
        <Typography variant="h4" gutterBottom>
          Logic Gate Calculator
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Choose a logic gate, configure the inputs and bit width, then view the
          output in decimal and binary.
        </Typography>

        <Stack spacing={3} sx={{ mt: 3 }}>
          <Stack direction="row" sx={{ alignItems: "center" }}>
            <Typography
              sx={{
                minWidth: 120,
                color: "text.secondary",
              }}
            >
              Input count:
            </Typography>

            <ToggleButtonGroup
              value={numInputs}
              exclusive
              disabled={gate === "NOT"}
              onChange={(_, next) => next !== null && setNumInputs(next)}
              // size="small"
              sx={{
                "& .MuiToggleButton-root": {
                  p: 1.5,
                  width: 40,
                },
              }}
            >
              <ToggleButton value={2}>2</ToggleButton>
              <ToggleButton value={3}>3</ToggleButton>
              <ToggleButton value={4}>4</ToggleButton>
            </ToggleButtonGroup>
          </Stack>

          <Stack direction="row" sx={{ alignItems: "center", spacing: 2 }}>
            <Typography
              sx={{
                minWidth: 120,
                color: "text.secondary",
              }}
            >
              Logic Gate:
            </Typography>
            <FormControl size="small" fullWidth>
              {/* <InputLabel id="gate-select-label">Gate</InputLabel> */}

              <Select
                labelId="gate-select-label"
                //   label="Gate"
                value={gate}
                onChange={(e: SelectChangeEvent) =>
                  setGate(e.target.value as GateType)
                }
                sx={{ width: "fit-content" }}
              >
                {GATES.map((g) => (
                  <MenuItem key={g} value={g}>
                    {g}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>{" "}
          </Stack>

          <Stack direction="row" sx={{ alignItems: "center", spacing: 2 }}>
            <Typography
              sx={{
                minWidth: 120,
                color: "text.secondary",
              }}
            >
              Bit-width:
            </Typography>
            <BitWidthSelect value={bitWidth} onChange={setBitWidth} />
          </Stack>

          <Stack direction="row" sx={{ alignItems: "center", spacing: 2 }}>
            <Typography
              sx={{
                minWidth: 120,
                color: "text.secondary",
              }}
            >
              Enter values:
            </Typography>
            <GateInputs
              gate={gate}
              inputs={inputs}
              onInputChange={handleInputChange}
              onClear={handleInpClr}
            />
          </Stack>

          <Paper elevation={2} sx={{ p: 2 }}>
            <Typography
              variant="h6"
              sx={{ fontFamily: '"JetBrains Mono", monospace' }}
            >
              Result: {result}
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Binary ({bitWidth}-bit):{" "}
              {result.toString(2).padStart(bitWidth, "0")}
            </Typography>
          </Paper>
        </Stack>
      </Container>
    </Box>
    // </div>
  );
}

{
  /* <Paper
      elevation={0}
      sx={{
        p: 4,
        maxWidth: 600,
        margin: "0 auto",
        gap: 8,
        backgroundColor: "transparent",
      }}
    >
      <Typography variant="h4" gutterBottom>
        Logic Gate Calculator
      </Typography>
      <br />
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
          {" "}
          Select input count:
        </Typography>
        <ToggleButtonGroup
          value={numInputs}
          exclusive
          disabled={gate === "NOT"}
          onChange={(_, next) => next !== null && setNumInputs(next)}
          size="small"
        >
          <ToggleButton value={2}>2 Inputs</ToggleButton>
          <ToggleButton value={3}>3 Inputs</ToggleButton>
          <ToggleButton value={4}>4 Inputs</ToggleButton>
        </ToggleButtonGroup>
      </div>
      <br />
      <br />

      <FormControl
        size="small"
        sx={{
          minWidth: 120,
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: 2,
        }}
      >
        <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
          {" "}
          Select gate:
        </Typography>
        
        <Select
          labelId="gate-select-label"
          value={gate}
          //   label="Gate"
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
      <br />
      <br />

      <BitWidthSelect value={bitWidth} onChange={setBitWidth} />
      <br />
      <br />

      <GateInputs
        gate={gate}
        inputs={inputs}
        onInputChange={handleInputChange}
      />
      <br />
      <br />
     
      <Paper
        elevation={2}
        sx={{
          p: 2,
          mt: 3,
          margin: "0 auto",
          justifyContent: "center",
          textAlign: "center",
          width: "fit-content",
        }}
      >
        <Typography
          variant="h6"
          sx={{ fontFamily: '"JetBrains Mono", monospace' }}
        >
          Result: {result}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Binary ({bitWidth}-bit): {result.toString(2).padStart(bitWidth, "0")}
        </Typography>
      </Paper>
    </Paper> */
}
