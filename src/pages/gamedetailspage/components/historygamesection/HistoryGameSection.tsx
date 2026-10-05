import { Box, Grid, Typography, Container } from "@mui/material";
import { IHistoryGameProps } from "./HistoryGameSection.types";
import DeSectionTitle from "../../../../components/partials/desectiontitle/DeSectionTitle";
import { colors } from "../../../../layout/theme";

export function HistoryGameSection(props: IHistoryGameProps) {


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
                    size={12}
                    sx={{
                        justifyContent: "center",
                        marginBottom: "20px",
                    }}
                >
                    <Typography
                        component="h6"
                        variant="h6"
                        sx={{
                            textTransform: "uppercase",
                            color: colors.primary,
                        }}
                    >
                        {props.gameName.replace("-", "")}
                    </Typography>
                    <DeSectionTitle
                        label={props.history.title}
                        accent={props.history.titleAccent}
                        description={props.history.subtitle}
                    />
                </Grid>
                <Grid
                    container
                    size={12}
                    spacing={8}
                >
                    {props.history.sections.map((section, index) => {
                        const isEven = index % 2 === 0;

                        return (
                            <Grid
                                container
                                size={12}
                                spacing={2}
                                key={index}
                                direction={isEven ? "row" : "row-reverse"}
                            >
                                <Grid
                                    size={{ xs: 12, md: 6 }}
                                >
                                    <Box
                                        component="img"
                                        src={section.img}
                                        aria-label={`imagem história ${index + 1}`}
                                        sx={{
                                            width: "100%",
                                            height: "54vh",
                                            minHeight: "200px",
                                            objectFit: "cover",
                                            border: `1px solid ${colors.borderStrong}`
                                        }}
                                    />
                                </Grid>
                                <Grid
                                    container
                                    size={{ xs: 12, md: 6 }}
                                    sx={{
                                        flexDirection: "column",
                                        justifyContent: "center",
                                        padding: "0 16px"
                                    }}

                                >
                                    <Typography
                                        component="h6"
                                        variant="h3"
                                        fontWeight="bold"
                                        sx={{
                                            color: colors.primary,
                                        }}
                                    >
                                        {section.title}
                                    </Typography>
                                    <Typography
                                        component="p"
                                        variant="body2"
                                    >
                                        {section.description}
                                    </Typography>
                                </Grid>
                            </Grid>
                        )
                    })}
                </Grid>
            </Container>
        </Grid>
    )
}





























// import { Box, Grid, Typography, IconButton, Card, CardMedia, SxProps } from "@mui/material";
// import { IHistoryGameProps } from "./HistoryGameSection.types";
// import { useState } from "react";
// import { IHistoryGame, IImgAndLabelSection } from "../../GameDetailsPage.types";
// import DeSectionTitle from "../../../../components/partials/desectiontitle/DeSectionTitle";
// import { colors } from "../../../../layout/theme";
// import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
// import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
// import { Theme } from "@mui/material/styles";

// export function HistoryGameSection(props: IHistoryGameProps) {
//     const [historySelected, setHistorySelected] = useState<IImgAndLabelSection>(props.history.sections[0]);
//     const [pageHistory, setPageHistory] = useState<number>(0);
//     const styleArrow: SxProps<Theme> = {
//         color: colors.black,
//         border: `1px solid ${colors.black}`,
//         backgroundColor: colors.white,
//         width: "24px",
//         height: "24px"
//     }

//     function handleHistory(direction: number) {
//         const sections = props.history.sections;
//         const totalSections = sections.length;

//         let nextIndex = pageHistory + direction;

//         if (nextIndex < 0) {
//             nextIndex = totalSections - 1;
//         } else if (nextIndex >= totalSections) {
//             nextIndex = 0;
//         }

//         setPageHistory(nextIndex);
//         setHistorySelected(sections[nextIndex]);
//     }

//     return (
//         <Grid
//             container
//             size={12}
//             sx={{
//                 height: "100vh",
//                 position: "relative",
//             }}
//         >
//             {/* <Box
//                 component="img"
//                 src={historySelected.img}
//                 alt=""
//                 aria-hidden
//                 sx={{
//                     position: "absolute",
//                     inset: 0,
//                     width: "100%",
//                     height: "100%",
//                     objectFit: "cover",
//                     objectPosition: "center top",
//                     opacity: 0.1,
//                     zIndex: 0,
//                 }}
//             /> */}
//             <Grid
//                 size={12}
//                 sx={{
//                     height: "40%",
//                     display: "flex",
//                     alignItems: "center",
//                     zIndex: 1,
//                 }}
//             >
//                 <Grid
//                     size={{
//                         xs: 12, md: 4
//                     }}
//                     sx={{
//                         padding: { xs: "0 2vw", md: "0 0 0 2vw" }
//                     }}
//                 >
//                     <Typography
//                         component="h6"
//                         variant="h6"
//                         sx={{
//                             textTransform: "uppercase",
//                             color: colors.primary,
//                         }}
//                     >
//                         {props.gameName.replace("-", "")}
//                     </Typography>
//                     <DeSectionTitle
//                         label={props.history.title}
//                         accent={props.history.titleAccent}
//                         size="medium"
//                     />
//                 </Grid>
//             </Grid>
//             <Grid
//                 size={12}
//                 sx={{
//                     height: "60%",
//                     display: "flex",
//                     alignItems: "center",
//                     justifyContent: "flex-end",
//                     zIndex: 1,
//                     padding: { xs: "0 2vw", md: "0 2vw 0 0" }
//                 }}
//             >
//                 <Grid
//                     size={{
//                         xs: 12,
//                         md: 6,
//                     }}
//                     sx={{
//                         display: "flex",
//                         alignItems: "center",
//                         justifyContent: "center",
//                         gap: 2
//                     }}
//                 >
//                     <Box
//                         sx={{
//                             width: "100%",
//                             // padding: "12px 16px",
//                             position: "relative",
//                             overflow: "hidden",
//                             borderRadius: "24px",
//                             backgroundColor: colors.surface,
//                             border: `1px solid ${colors.borderStrong}`
//                         }}
//                     >
//                         <Box
//                             component="img"
//                             src={historySelected.img}
//                             alt="Card-historia"
//                             sx={{
//                                 width: "100%",
//                                 height: "160px",
//                                 objectFit: "cover",
//                                 marginBottom: "12px",
//                             }}
//                         />
//                         <Box
//                             sx={{
//                                 padding: "0 12px",
//                             }}
//                         >
//                             <Typography
//                                 component="p"
//                                 variant="body2"
//                                 sx={{
//                                     fontSize: "0.9rem"
//                                 }}
//                             >
//                                 {historySelected.description}
//                             </Typography>
//                         </Box>
//                         <Box
//                             sx={{
//                                 display: "flex",
//                                 justifyContent: "space-between",
//                                 width: "60px",
//                                 borderRadius: "24px",
//                                 backgroundColor: colors.surface,
//                                 marginTop: "12px",
//                             }}
//                         >
//                             <IconButton
//                                 onClick={() => handleHistory(-1)}
//                                 sx={styleArrow}
//                                 aria-label="Anterior"
//                             >
//                                 <KeyboardArrowLeftIcon />
//                             </IconButton>
//                             <IconButton
//                                 onClick={() => handleHistory(1)}
//                                 sx={styleArrow}
//                                 aria-label="Próximo"
//                             >
//                                 <KeyboardArrowRightIcon />
//                             </IconButton>
//                         </Box>
//                     </Box>
//                 </Grid>
//             </Grid>
//         </Grid>
//     )
// }