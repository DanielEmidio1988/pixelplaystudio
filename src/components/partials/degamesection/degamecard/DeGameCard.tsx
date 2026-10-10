import { Box, Card, CardMedia, Typography } from "@mui/material";
import { colors } from "../../../../layout/theme";
import { IDeGameCardProps } from "./DeGameCard.types";
import { useLocation, useNavigate } from "react-router-dom";
import { routesMap } from "../../../routercomponent/Routes";


export default function DeGameCard({
  title,
  description,
  image,
  icon,
  page,
}: IDeGameCardProps) {
  const navigation = useNavigate();
  const location = useLocation();

  const handleCardClick = () => {
    const isNossosJogos = location.pathname.includes(routesMap.games);

    if (isNossosJogos) {
      navigation(page);
    } else {
      navigation(`${routesMap.games}/${page}`);
    }
  };

  return (
    <Box
      component="article"
      sx={{
        width: "100%",
      }}
    >
      <Card
        sx={{
          position: "relative",
          height: "64vh",
          overflow: "hidden",
          borderColor: colors.borderStrong,
          boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
          display: {
            xs: "none",
            md: "block",
          },
          cursor: "pointer",
        }}
        onClick={
          () => handleCardClick()
        }
      >
        <CardMedia
          component="img"
          image={image}
          alt={title}
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />

        {/* gradient overlay */}
        <Box
          aria-hidden
          sx={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(13,13,22,0.9) 0%, rgba(13,13,22,0.2) 50%, transparent 100%)",
          }}
        />
      </Card>

      {/* Icon / description */}
      <Box
        sx={{
          width: "100%",
          p: 2,
          display: "flex",
          alignItems: "center",
          gap: 2,
        }}
        onClick={
          () => handleCardClick()
        }
      >
        <Box
          component="img"
          src={icon}
          sx={{
            border: `1px solid ${colors.border}`,
            width: "60px",
            height: "60px",
            objectFit: "cover",
            borderRadius: "12px",
            cursor: "pointer",
          }}
        />
        <Box>
          <Typography
            component="p"
            variant="body2"
            fontWeight="bold"
          >
            {title}
          </Typography>
          <Typography
            component="p"
            variant="body2"
            sx={{
              fontSize: "0.8rem",
              mt: 0.5,
            }}
          >
            {description}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
