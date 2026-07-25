import { Box, Typography, Link } from "@mui/material";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 2,
        mt: "auto",
        textAlign: "center",
        borderTop: "1px solid #efefef",
        borderColor: "divider",
      }}
    >
      <Typography variant="body2" color="text.secondary">
        Built by @jaeytea ·{" "}
        <Link
          href="https://github.com/jaeytea/digi-cal"
          target="_blank"
          rel="noopener noreferrer"
          color="primary"
        >
          View on GitHub
        </Link>
      </Typography>
    </Box>
  );
}
