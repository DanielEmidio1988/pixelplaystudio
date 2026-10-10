import { Box, Container, Divider, Grid, Stack } from "@mui/material";
import DeGameCard from "./degamecard/DeGameCard";
import DeSectionTitle from "../desectiontitle/DeSectionTitle";
import { colors } from "../../../layout/theme";
import {
  gameAethercore,
  gameLumina,
  gameTwilightNexus,
  gameRift,
  gameAethercoreIcon,
  gameLuminaIcon,
  gameTwilightNexusIcon,
  gameRiftIcon,
} from "../../../layout/theme/images";
import { IDeGameCardProps } from "./degamecard/DeGameCard.types";
import { PageGame } from "../../../pages/gamedetailspage/GameDetailsPage.types";

const games: IDeGameCardProps[] = [
  {
    title: "Twilight Nexus",
    description: "Explore terras além do horizonte e descubra os segredos do Nexus",
    image: gameTwilightNexus,
    icon: gameTwilightNexusIcon,
    page: PageGame.twilightnexus
  },
  {
    title: "Aethercore",
    description: "O mundo que a humanidade construiu agora quer sobreviver sem ela",
    image: gameAethercore,
    icon: gameAethercoreIcon,
    page: PageGame.aethercore
  },
  {
    title: "Lumina",
    description: "Encare uma jornada e salve o mundo do Rei Demonio",
    image: gameLumina,
    icon: gameLuminaIcon,
    page: PageGame.lumina
  },
  {
    title: "Rift",
    description: "Explore uma cidade repleta de mistérios, enfrente ameaças sobrenaturais",
    image: gameRift,
    icon: gameRiftIcon,
    page: PageGame.rift
  },
];

export default function DeGamesSection() {

  return (
    <Grid
      container
      size={12}
      component="section"
      aria-label="Nosso Universo"
      sx={{ py: 8, position: "relative" }}
    >
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          inset: "0 20% 40% 20%",
          opacity: 0.5,
          background: `radial-gradient(ellipse at center, ${colors.glowPrimary}40 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      <Container maxWidth="lg" sx={{ px: { xs: 3, md: 6 }, position: "relative" }}>
        <Stack gap={4}>
          {/* Header row */}
          <Box sx={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 4 }}>
            <DeSectionTitle
              label="NOSSO"
              accent="UNIVERSO"
              description="Explore experiências que desafiam a realidade criadas pela Pixel Play."
            />
            <Divider
              flexItem
              sx={{
                flex: 1,
                alignSelf: "flex-end",
                mb: 1,
                borderColor: "transparent",
                backgroundImage: `linear-gradient(90deg, transparent, ${colors.glowSecondary}, transparent)`,
                height: 1,
              }}
            />
          </Box>

          {/* Game grid */}
          <Grid container size={12} spacing={1}>
            {games.map((game, index) => {
              return (
                <Grid 
                  key={index}
                  size={{ 
                    xs: 12, 
                    md: 6 
                  }} 
                >
                    <DeGameCard {...game} />
                </Grid>
              )
            })}
          </Grid>
        </Stack>
      </Container>
    </Grid>
  );
}
