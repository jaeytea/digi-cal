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

  return (
    <Container maxWidth="sm" sx={{ py: 6 }}>
      <Typography variant="h4" gutterBottom>
        Number System Conversion
      </Typography>
      <Typography variant="body2" color="text.secondary">
        Enter a value, choose the source and destination number systems, and
        view the converted result instantly.
      </Typography>

      <Stack spacing={3} sx={{ mt: 3 }}>
        <TextField
          label="Value"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          size="small"
        />

        <Stack direction="row" spacing={2}>
          <FormControl size="small" fullWidth>
            <InputLabel id="from-radix-label">From</InputLabel>
            <Select
              labelId="from-radix-label"
              value={fromRadix}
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
  );
}
