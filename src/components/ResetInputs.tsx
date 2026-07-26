import { Button, Tooltip } from "@mui/material";
import LoopOutlinedIcon from "@mui/icons-material/LoopOutlined";

export function ResetInputs({ onClear }: { onClear: () => void }) {
  return (
    <Button onClick={onClear}>
      <Tooltip title="Reset inputs">
        <LoopOutlinedIcon />
      </Tooltip>
    </Button>
  );
}
