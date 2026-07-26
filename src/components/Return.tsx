import { Button } from "@mui/material";
// import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ArrowCircleLeftOutlinedIcon from "@mui/icons-material/ArrowCircleLeftOutlined";
import { useNavigate } from "react-router-dom";

export default function Return() {
  const navigate = useNavigate();

  return (
    <Button
      variant="text"
      onClick={() => navigate("/")}
      sx={{
        mt: 5,
        ml: 30,
        textTransform: "none",
        alignSelf: "flex-start",
        zIndex: 999,
        position: "relative",
      }}
    >
      <ArrowCircleLeftOutlinedIcon sx={{ fontSize: "3em" }} />
    </Button>
  );
}
