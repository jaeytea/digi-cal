import { AppBar, Toolbar, Typography } from "@mui/material";
import DvrOutlinedIcon from "@mui/icons-material/DvrOutlined";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{ backgroundColor: "#f5f5f5", mb: 5 }}
    >
      <Toolbar onClick={() => navigate("/")} sx={{ cursor: "pointer" }}>
        <Typography
          variant="h4"
          component="div"
          sx={{ color: "green", fontWeight: "bold", ml: 2 }}
        >
          <DvrOutlinedIcon
            sx={{ mr: 2, fontSize: "1em", mt: 2, alignItems: "center" }}
          />
          Digital Logic Calculator
        </Typography>
      </Toolbar>
    </AppBar>
  );
}
