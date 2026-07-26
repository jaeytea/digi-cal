import { AppBar, Toolbar, Typography } from "@mui/material";
import DvrOutlinedIcon from "@mui/icons-material/DvrOutlined";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{ backgroundColor: "#f5f5f5", mb: 1 }}
    >
      <Toolbar
        sx={{
          cursor: "pointer",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <Typography
          onClick={() => navigate("/")}
          variant="h4"
          component="div"
          sx={{ color: "green", fontWeight: "bold", ml: 1 }}
        >
          <DvrOutlinedIcon sx={{ mr: 2, fontSize: "1em", mt: 2, mb: -0.5 }} />
          Digital Logic Calculator
        </Typography>

        <Typography
          onClick={() => navigate("/truthtables")}
          variant="h6"
          component="div"
          sx={{
            justifyContent: "flex-end",
            color: "green",
            fontStyle: "italic",
            ml: 1,
            fontSize: "1em",
          }}
        >
          {" "}
          Truth-Table
        </Typography>
      </Toolbar>
    </AppBar>
  );
}
