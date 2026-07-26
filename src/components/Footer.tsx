import { Box, Typography, Link } from "@mui/material";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 2,
        mt: "auto",
        textAlign: "center",
        justifyContent: "center",
        borderTop: "1px solid #efefef",
        borderColor: "divider",
        display: "flex",
      }}
    >
      <Typography variant="body2" color="text.secondary">
        © {new Date().getFullYear()} . Built by{" "}
        <Link
          href="https://github.com/jaeytea"
          target="_blank"
          rel="noopener noreferrer"
          color="primary"
        >
          @jaeytea
        </Link>
      </Typography>
    </Box>
  );
}
