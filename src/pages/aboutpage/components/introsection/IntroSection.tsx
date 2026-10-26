import { Grid, Container, Typography } from "@mui/material";
import { IMetric } from "./IntroSection.types";
import { IntroSectionCards } from "./IntroSectionCards";
import { colors } from "../../../../layout/theme";
import DeSectionTitle from "../../../../components/partials/desectiontitle/DeSectionTitle";

export function IntroSection() {
    const metrics: IMetric[] = [
        {
            label: "2018",
            description: "A primeira linha de código",
            color: colors.primary,
        },
        {
            label: "4",
            description: "Titulos premiados",
            color: colors.secondary,
        },
        {
            label: "5M+",
            description: "Jogadores ativos",
            color: colors.tertiary,
        },
        {
            label: "200+",
            description: "Colaboradores globais",
            color: colors.white,
        }
    ]

    return (
        <Grid
            container
            size={12}
            sx={{
                padding: "20px 0",
                position: "relative",
            }}
        >
            <Container
                maxWidth="lg"
                sx={{
                    px: { xs: 3, md: 6 }
                }}
            >
                <Grid 
                    container 
                    size={12}
                    sx={{
                        marginTop: "4vh"
                    }}
                >
                    <Grid size={{ xs: 12, md: 6 }}>
                        <DeSectionTitle
                            label="Do Pixel ao"
                            accent="Multiverso Digital"
                        />
                        <Typography
                            component="p"
                            variant="body2"
                            sx={{
                                margin: "20px 0"
                            }}
                        >
                            Fundada em 2018 em um pequeno estúdio em São Paulo, a Pixel Play
                            nasceu com o sonho de levar a criatividade brasileira para o topo do
                            mercado global de games.
                        </Typography>
                        <Typography
                            component="p"
                            variant="body2"
                        >
                            O que começou com uma equipe de cinco apaixonados por RPGs se
                            transformou em um hub de inovação com mais de 200 talentos
                            internacionais, unidos pela missão de criar narrativas inesquecíveis.
                        </Typography>
                    </Grid>
                    <Grid size={{ xs: 12, md: 6 }}>
                        <IntroSectionCards
                            metrics={metrics || []}
                        />
                    </Grid>
                </Grid>
            </Container>
        </Grid>
    )
}