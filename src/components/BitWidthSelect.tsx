import {
  ToggleButtonGroup,
  ToggleButton,
  Tooltip,
  IconButton,
  Stack,
} from "@mui/material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import type { BitWidth } from "../services/gates";

interface Props {
  value: BitWidth;
  onChange: (value: BitWidth) => void;
}

export default function BitWidthSelect({ value, onChange }: Props) {
  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
      <ToggleButtonGroup
        value={value}
        exclusive
        onChange={(_, next) => next !== null && onChange(next)}
        size="small"
      >
        <ToggleButton value={4}>4-bit</ToggleButton>
        <ToggleButton value={8}>8-bit</ToggleButton>
        <ToggleButton value={16}>16-bit</ToggleButton>
      </ToggleButtonGroup>

      <Tooltip
        title="Gates like NOT, NAND, NOR, and XNOR flip bits, which can produce negative numbers in JavaScript's underlying math. Bit-width tells the calculator how many bits to treat as 'the whole number,' so results wrap around cleanly instead of showing negatives, like irl digital logic circuits."
        arrow
        placement="right"
        sx={{ maxWidth: 500 }}
      >
        <IconButton size="small">
          <InfoOutlinedIcon fontSize="small" />
        </IconButton>
      </Tooltip>
    </Stack>
  );
}
