import { Box, Grid, Container, Dialog, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { IGameShowSectionProps } from "./GameShowSection.types";
import DeSectionTitle from "../../../../components/partials/desectiontitle/DeSectionTitle";
import { colors } from "../../../../layout/theme";
import { useState } from "react";
import { DeBtn } from "../../../../components/partials/debtn/DeBtn";

export function GameShowSection(props: IGameShowSectionProps) {
    const [openGS, setOpenGS] = useState<boolean>(false);
    const heightImg: number = 420;
    const smallImageHeight: number = (heightImg - 8) / 2;

    return (
        <Grid
            component="section"
            container
            size={12}
            sx={{
                padding: "4vh 0",
                py: 8,
            }}
        >
            <Dialog
                open={openGS}
                onClose={() => setOpenGS(false)}
                maxWidth="md"
                fullWidth
                sx={{
                    "& .MuiDialog-paper": {
                        backgroundColor: colors.surface,
                    }
                }}
            >
                <Grid
                    size={12}
                    sx={{
                        height: "100%",      
                        backgroundColor: colors.surface,
                        backdropFilter: "blur(6px)",
                        padding: "8vh 0",
                        position: "relative",
                    }}
                >

                    <IconButton
                        aria-label="close"
                        onClick={() => setOpenGS(false)}
                        sx={{
                            position: "absolute",
                            right: 24,
                            top: 12,
                            color: colors.white,
                            border: `1px solid ${colors.borderStrong}`,
                            borderRadius: "8px",
                            zIndex: 10,

                            "&:hover": {
                                backgroundColor: "rgba(255, 255, 255, 0.08)",
                                borderColor: colors.white,
                            },
                        }}
                    >
                        <CloseIcon
                            sx={{
                                fontSize: "1rem",
                                fontWeight: "bold",
                            }}
                        />
                    </IconButton>

                    <Box
                        sx={{
                            width: "100%",
                            height: "72vh",
                            overflow: "auto",
                        }}
                    >
                        <Container
                            maxWidth="lg"
                            sx={{
                                px: { xs: 3, md: 6 },

                            }}
                        >
                            <Box
                                sx={{
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: 3, 
                                }}
                            >
                                {props.gameshow.slides.map((game, index) => {
                                    return (
                                        <Box
                                            key={index}
                                            component="img"
                                            src={game.img}
                                            sx={{
                                                width: "100%",
                                                borderRadius: "12px",
                                            }}
                                        />
                                    )
                                })}
                            </Box>
                        </Container>
                    </Box>
                </Grid>
            </Dialog>
            <Container
                maxWidth="lg"
                sx={{
                    px: { xs: 3, md: 6 }
                }}
            >
                <Grid
                    size={12}
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        marginTop: "8vh",
                    }}
                >
                    <DeSectionTitle
                        label={props.gameshow.title}
                        accent={props.gameshow.titleAccent}
                        {...(props.gameshow.titleDescription ? { description: props.gameshow.titleDescription } : "")}
                    />
                </Grid>

                <Grid
                    size={12}
                    container
                    spacing={1}
                    sx={{
                        marginTop: "4vh",
                        alignItems: "stretch",
                        cursor: "pointer",
                    }}
                    onClick={() => setOpenGS(true)}
                >
                    {/* Imagem Principal */}
                    <Grid size={{ xs: 12, md: 7 }} sx={{ display: "flex" }}>
                        <Box
                            component="img"
                            src={props.gameshow.slides[0].img}
                            alt="card-game"
                            sx={{
                                width: "100%",
                                height: { xs: "280px", md: `${heightImg}px` },
                                borderRadius: "12px",
                                border: `1px solid ${colors.border}`,
                                boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
                                objectFit: "cover",
                            }}
                        />
                    </Grid>

                    {/* Grade das 4 imagens menores */}
                    <Grid
                        container
                        spacing={1}
                        size={{ xs: 12, md: 5 }}
                        sx={{
                            display: "flex",
                            flexDirection: "row",
                            justifyContent: "space-between",
                        }}
                    >
                        {props.gameshow.slides.filter((_, i) => i > 0).map((slide, index) => {
                            return (
                                <Grid
                                    size={{ xs: 12, md: 6 }}
                                    key={index}
                                    sx={{ display: "flex" }}
                                >
                                    <Box
                                        component="img"
                                        src={slide.img}
                                        alt="card-game"
                                        sx={{
                                            width: "100%",
                                            height: { xs: "200px", md: `${smallImageHeight}px` }, // Proporcional exato à altura da esquerda
                                            borderRadius: "12px",
                                            border: `1px solid ${colors.border}`,
                                            boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
                                            objectFit: "cover",
                                        }}
                                    />
                                </Grid>
                            );
                        })}
                    </Grid>

                </Grid>
                <Grid
                    size={12}
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        marginTop: 2,
                    }}
                >
                    <DeBtn
                        label="Abrir galeria"
                        variant="contained"
                        action={() => setOpenGS(true)}
                        size="small"
                        layoutBtn="default"
                    />
                </Grid>
            </Container>
        </Grid>
    );
}