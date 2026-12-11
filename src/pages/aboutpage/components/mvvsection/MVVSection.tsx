import { Grid, Container, Typography, Box } from "@mui/material";
import { colors } from "../../../../layout/theme";
import { IMVVInfo } from "./MVVSection.types";
import MissionIcon from "../../../../assets/gallery/aboutpage/IconMission.svg";
import VisionIcon from "../../../../assets/gallery/aboutpage/IconVision.svg";
import ValueIcon from "../../../../assets/gallery/aboutpage/IconValue.svg";
import React from "react";

export function MVVSection() {
    const mvvInfos: IMVVInfo[] = [
        {
            icon: MissionIcon,
            title: "Missão",
            description: "Desbravar novas fronteiras tecnológicas para entregar diversão pura e conexões sociais profundas através do entretenimento interativo."
        },
        {
            icon: VisionIcon,
            title: "Visão",
            description: "Tornar-se o estúdio referência global em Gacha-Core e RPGs imersivos, elevando o padrão artístico e narrativo da indústria."
        },
        {
            icon: ValueIcon,
            title: "Valores",
            description: "Transparência radical, prioridade total à comunidade e o fomento contínuo da cultura gamer brasileira em escala mundial."
        }
    ]

    return (
        <Grid
            container
            size={12}
            sx={{
                padding: "8vh 0",
                position: "relative",
                backgroundColor: colors.black,
            }}
        >
            <Container
                maxWidth="lg"
                sx={{
                    px: { xs: 3, md: 6 }
                }}
            >
                <Grid container size={12} spacing={1}>
                    {mvvInfos.map((info, index) => {
                        return (
                            <Grid
                                key={index}
                                size={{
                                    xs: 12,
                                    md: 4
                                }}
                                sx={{
                                    borderRadius: "24px",
                                    border: `1px solid ${colors.surfaceSecondary}`,
                                    backgroundColor: colors.surface,
                                    padding: "32px",
                                }}
                            >
                                <Box
                                    component="img"
                                    src={info.icon}
                                    alt={info.title}
                                    style={{ width: 40, height: 40 }}
                                />
                                <Typography
                                    variant="body1"
                                    component="p"
                                    fontWeight="bold"
                                    sx={{
                                        margin: "8px 0"
                                    }}
                                >
                                    {info.title}
                                </Typography>
                                <Typography
                                    variant="body2"
                                    component="p"
                                    sx={{
                                        fontSize: "0.9rem"
                                    }}
                                >
                                    {info.description}
                                </Typography>
                            </Grid>
                        )
                    })}
                </Grid>

            </Container>
        </Grid>
    )
}