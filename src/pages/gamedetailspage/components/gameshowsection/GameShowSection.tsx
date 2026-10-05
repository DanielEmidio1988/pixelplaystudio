import { Box, Grid, Typography, Container } from "@mui/material";
import { IGameShowSectionProps } from "./GameShowSection.types";
import DeSectionTitle from "../../../../components/partials/desectiontitle/DeSectionTitle";
import { colors } from "../../../../layout/theme";

export function GameShowSection(props: IGameShowSectionProps) {
    const heightImg = 420;
    const smallImageHeight = (heightImg - 8) / 2;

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
                    }}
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
            </Container>
        </Grid>
    );
}