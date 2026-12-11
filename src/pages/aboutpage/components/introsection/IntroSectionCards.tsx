import { IIntroSectionCardProps } from "./IntroSection.types";
import { Grid, Typography } from "@mui/material";
import { colors } from "../../../../layout/theme";

export function IntroSectionCards(props: IIntroSectionCardProps) {
    return (
        <Grid container size={12} spacing={1}>
            {props.metrics.map((metric, index) => {
                return (
                    <Grid
                        size={6}
                        sx={{
                            backgroundColor: colors.surface,
                            borderRadius: "16px",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "center",
                            marginTop: index === 0 ? "20px" : 0,
                            padding: "32px 0",
                        }}
                        key={index}
                    >
                        <Typography
                            variant="h3"
                            component="h3"
                            fontWeight="bold"
                            sx={{
                                color: metric.color,
                                cursor: "default",
                            }}
                        >
                            {metric.label}
                        </Typography>
                        <Typography
                            variant="body2"
                            component="label"
                            sx={{
                                color: colors.white,
                                cursor: "default",
                                fontSize: "0.9rem"
                            }}
                        >
                            {metric.description}
                        </Typography>
                    </Grid>
                )
            })}

        </Grid>
    )
}