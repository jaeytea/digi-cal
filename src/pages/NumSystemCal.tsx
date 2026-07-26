import { useState } from "react";
import {
  Container,
  Typography,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
  Stack,
  type SelectChangeEvent,
} from "@mui/material";
import { convertBase } from "../services/numSys";
import Return from "../components/Return";
import { Box } from "@mui/material";
import { ResetInputs } from "../components/ResetInputs";

const RADIX_OPTIONS = [
  { label: "Binary", value: 2 },
  { label: "Octal", value: 8 },
  { label: "Decimal", value: 10 },
  { label: "Hexadecimal", value: 16 },
];

export function NumSystemCal() {
  const [inputValue, setInputValue] = useState("0");
  const [fromRadix, setFromRadix] = useState(10);
  const [toRadix, setToRadix] = useState(2);
  const [error, setError] = useState<string | null>(null);

  let result = "";
  try {
    result = convertBase(inputValue, fromRadix, toRadix);
    if (error) setError(null);
  } catch (e) {
    if (e instanceof Error && e.message !== error) setError(e.message);
  }

  const handleInpClr = () => {
    setInputValue("0");
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
      <Return />
      <Container maxWidth="sm" sx={{ width: "80%", mt: -6 }}>
        <Typography variant="h4" gutterBottom>
          Number System Conversion
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Enter a value, choose the source and destination number systems, and
          view the converted result instantly.
        </Typography>

        <Stack spacing={3} sx={{ mt: 3 }}>
          <Stack direction="row" sx={{ alignItems: "center", spacing: 2 }}>
            <Typography
              sx={{
                minWidth: 120,
                color: "text.secondary",
              }}
            >
              Enter value:
            </Typography>
            <TextField
              label="Value"
              type="number"
              placeholder="0"
              value={inputValue === "0" ? "" : inputValue}
              onChange={(e) => {
                const raw = e.target.value;
                setInputValue(raw === "" ? "0" : raw);
              }}
              size="small"
            />
          </Stack>
          <Box
            sx={{
              display: "flex",
              //   flexDirection: "row",
              //   gap: 2,
              //   alignItems: "center",
              justifyContent: "space-between",
              //   width: "100%",
            }}
          >
            <Stack direction="row" sx={{ alignItems: "center", spacing: 2 }}>
              <Typography
                sx={{
                  minWidth: 120,
                  color: "text.secondary",
                }}
              >
                Convert:
              </Typography>
              <Stack direction="row" spacing={2}>
                <FormControl size="small" fullWidth>
                  <InputLabel id="from-radix-label">From</InputLabel>
                  <Select
                    labelId="from-radix-label"
                    value={fromRadix}
                    sx={{ minWidth: 150 }}
                    label="From"
                    onChange={(e: SelectChangeEvent<number>) =>
                      setFromRadix(Number(e.target.value))
                    }
                  >
                    {RADIX_OPTIONS.map((opt) => (
                      <MenuItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <FormControl size="small" fullWidth>
                  <InputLabel id="to-radix-label">To</InputLabel>
                  <Select
                    labelId="to-radix-label"
                    value={toRadix}
                    label="To"
                    sx={{ minWidth: 150 }}
                    onChange={(e: SelectChangeEvent<number>) =>
                      setToRadix(Number(e.target.value))
                    }
                  >
                    {RADIX_OPTIONS.map((opt) => (
                      <MenuItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Stack>
            </Stack>
            <ResetInputs onClear={handleInpClr} />
          </Box>

          <Paper elevation={2} sx={{ p: 2 }}>
            {error ? (
              <Typography color="error">{error}</Typography>
            ) : (
              <Typography
                variant="h6"
                sx={{ fontFamily: '"JetBrains Mono", monospace' }}
              >
                Result: {result}
              </Typography>
            )}
          </Paper>
        </Stack>
      </Container>
    </Box>
  );
}
