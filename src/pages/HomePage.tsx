import { useNavigate } from "react-router-dom";
import {
  Container,
  Typography,
  Card,
  CardActionArea,
  CardContent,
  Stack,
} from "@mui/material";
import CalculateOutlinedIcon from "@mui/icons-material/CalculateOutlined";
import PointOfSaleOutlinedIcon from "@mui/icons-material/PointOfSaleOutlined";

export function HomePage() {
  const navigate = useNavigate();

  return (
    <Container maxWidth="sm" sx={{ py: 6, textAlign: "center" }}>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Your one-stop tool for digital logic computations.
      </Typography>

      <Stack direction="row" spacing={3} sx={{ justifyContent: "center" }}>
        <Card sx={{ width: 220 }}>
          <CardActionArea
            onClick={() => navigate("/gatecal")}
            sx={{
              p: 2,
              transition: "all 0.2s ease-in-out",
              borderRadius: 2,

              "&:hover": {
                transform: "scale(1.03)",
                boxShadow: 6,
                backgroundColor: "#a6dca9",
              },
            }}
          >
            <CardContent>
              <CalculateOutlinedIcon
                sx={{
                  fontSize: "7em",
                  mb: 2,
                  color: "green",
                  fontWeight: "bold",
                }}
              />
              <Typography variant="h6">Gate Logic Calculator</Typography>
            </CardContent>
          </CardActionArea>
        </Card>

        <Card sx={{ width: 220 }}>
          <CardActionArea
            onClick={() => navigate("/numsystemcal")}
            sx={{
              p: 2,
              transition: "all 0.2s ease-in-out",
              borderRadius: 2,

              "&:hover": {
                transform: "scale(1.03)",
                boxShadow: 6,
                backgroundColor: "#a6dca9",
              },
            }}
          >
            <CardContent>
              <PointOfSaleOutlinedIcon
                sx={{
                  fontSize: "7em",
                  mb: 2,
                  color: "green",
                  fontWeight: "bold",
                }}
              />
              <Typography variant="h6">Number System Conversion</Typography>
            </CardContent>
          </CardActionArea>
        </Card>
      </Stack>
    </Container>
  );
}
