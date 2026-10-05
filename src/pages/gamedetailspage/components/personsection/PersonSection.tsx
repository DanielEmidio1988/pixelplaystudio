import { Box, Grid, Typography, IconButton, Card, CardMedia } from "@mui/material";
import { IPersonSectionProps } from "./PersonSection.types";
import { useState, useRef } from "react";
import { IPersonsGame } from "../../GameDetailsPage.types";
import { colors } from "../../../../layout/theme";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import StarIcon from '@mui/icons-material/Star';
import DeSectionTitle from "../../../../components/partials/desectiontitle/DeSectionTitle";

export function PersonSection(props: IPersonSectionProps) {
    const [personSelected, setPersonSelected] = useState<IPersonsGame>(props.persons[0]);
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const handleScroll = (direction: "up" | "down") => {
        if (scrollContainerRef.current) {
            const scrollAmount = 100; // pixels que vai mover por clique
            scrollContainerRef.current.scrollBy({
                top: direction === "up" ? -scrollAmount : scrollAmount,
                behavior: "smooth"
            });
        }
    };

    return (
        <Grid
            container
            size={12}
            sx={{
                bgcolor: colors.background,
                color: colors.white,
                position: "relative",
                pb: { xs: 12, md: 0 },
            }}
        >
            {/* Conteúdo Principal: Imagem do Personagem + Informações */}
            <Grid
                size={12}
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    marginTop: "12px"
                }}
            >
                <DeSectionTitle
                    label="Lista de"
                    accent="personagens"
                />
            </Grid>
            <Grid
                container
                size={12}
                justifyContent="center"
                alignItems="center"
                sx={{
                    position: "relative",
                    height: "100vh",
                }}
            >
                <Grid
                    size={{ xs: 12, md: 4 }}
                    sx={{
                        height: "90vh",
                        display: "flex",
                        justifyContent: "center",
                    }}
                >
                    <Card
                        sx={{
                            position: "relative",
                            height: "100%",
                            width: "100%",
                            overflow: "hidden",
                            borderColor: colors.borderStrong,
                            boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
                        }}
                    >
                        <CardMedia
                            component="img"
                            image={personSelected?.image}
                            alt={personSelected?.name}
                            sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                        />
                    </Card>

                </Grid>
                <Grid
                    size={{ xs: 11, md: 4 }}
                    sx={{
                        px: { xs: 2, md: 4 },
                        position: { xs: "absolute", md: "relative" },
                        bottom: { xs: "6%", md: "auto" },
                        left: { xs: "50%", md: "auto" },
                        transform: { xs: "translateX(-50%)", md: "none" },
                        backdropFilter: { xs: "blur(6px)", md: "none" },
                        backgroundColor: { xs: "rgba(0,0,0,0.6)", md: "transparent" },
                        borderRadius: "0 32px 32px 0",
                        border: { xs: `2px solid ${colors.white}`, md: "none" },
                        zIndex: 5
                    }}
                >
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            gap: 2,
                        }}
                    >
                        <Typography
                            component="h2"
                            variant="h1"
                            sx={{
                                fontWeight: "bold",
                                color: colors.white,
                                cursor: "default",

                            }}
                        >
                            {personSelected?.name}
                        </Typography>
                    </Box>
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "center",
                            gap: "4px",
                            marginBottom: "12px",
                        }}
                    >
                        {Array.from({
                            length: personSelected.rarity
                        }).map((_, index) => (
                            <StarIcon
                                key={index}
                                sx={{
                                    color: colors.secondary,
                                    fontSize: "1rem",
                                }}
                            />
                        ))}
                    </Box>
                    <Box
                        sx={{
                            height: { xs: "20vh", md: "unset" },
                            overflow: "auto",
                        }}
                    >
                        <Typography
                            component="p"
                            variant="body2"
                            sx={{
                                lineHeight: 1.6,
                                color: colors.white,
                                marginTop: 2,
                                fontSize: "0.9rem",
                            }}
                        >
                            {personSelected?.description}
                        </Typography>
                    </Box>

                </Grid>
            </Grid>

            {/* Painel Lateral / Inferior de Avatares */}
            <Grid
                size={12}
                sx={{
                    display: "flex",
                    flexDirection: { xs: "row", md: "column" },
                    alignItems: "center",
                    justifyContent: "flex-start",
                    width: { xs: "100%", md: "110px" },
                    height: { xs: "auto", md: "75vh" },
                    position: "absolute",
                    bottom: 0,
                    top: { xs: "auto", md: "12%" },
                    left: 0,
                    zIndex: 10,
                    backgroundColor: "transparent",
                    py: 2,
                    px: 1,
                }}
            >
                {/* Seta Para Cima (Apenas Desktop) */}
                <IconButton
                    onClick={() => handleScroll("up")}
                    sx={{
                        display: { xs: "none", md: "flex" },
                        color: "rgba(255,255,255,0.7)",
                        mb: 1,
                        "&:hover": { color: "#fff" }
                    }}
                >
                    <KeyboardArrowUpIcon />
                </IconButton>

                {/* Container com Scroll controlado e barras de rolagem ocultas */}
                <Box
                    ref={scrollContainerRef}
                    sx={{
                        display: "flex",
                        flexDirection: { xs: "row", md: "column" },
                        alignItems: "center",
                        width: "100%",
                        maxHeight: { xs: "auto", md: "55vh" },
                        overflowX: { xs: "auto", md: "hidden" },
                        overflowY: { xs: "hidden", md: "auto" },
                        padding: { xs: "20px", md: "20px 0" },
                        gap: 2.5,
                        px: 1,
                        scrollBehavior: "smooth",
                        scrollbarWidth: "none",
                        msOverflowStyle: "none",
                        "&::-webkit-scrollbar": {
                            display: "none"
                        }
                    }}
                >
                    {props.persons?.map((person) => {
                        const isSelected = personSelected?.name === person.name;
                        return (
                            <Box
                                key={`${person.name.trim()}`}
                                onClick={() => setPersonSelected(person)}
                                component="img"
                                src={person.avatar}
                                alt={person.name}
                                sx={{
                                    width: "65px",
                                    height: "65px",
                                    minWidth: "65px",
                                    minHeight: "65px",
                                    borderRadius: "50%",
                                    cursor: "pointer",
                                    objectFit: "cover",
                                    transition: "all 0.3s ease",
                                    border: isSelected ? `3px solid ${colors.primary}` : "2px solid transparent",
                                    transform: isSelected ? "scale(1.1)" : "scale(1)",
                                    opacity: isSelected ? 1 : 0.5,
                                    boxShadow: isSelected ? `0px 0px 12px ${colors.textSecondary}` : "none",
                                    "&:hover": {
                                        transform: "scale(1.05)",
                                        opacity: 1
                                    }
                                }}
                            />
                        )
                    })}
                </Box>

                {/* Seta Para Baixo (Apenas Desktop) */}
                <IconButton
                    onClick={() => handleScroll("down")}
                    sx={{
                        display: { xs: "none", md: "flex" },
                        color: "rgba(255,255,255,0.7)",
                        mt: "auto",
                        "&:hover": { color: colors.white, }
                    }}
                >
                    <KeyboardArrowDownIcon />
                </IconButton>
            </Grid>
        </Grid>
    )
}