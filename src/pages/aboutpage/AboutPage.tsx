import { Grid } from "@mui/material";
import DeHeroBanner from "../../components/partials/deherobanner/DeHeroBanner";
import { IBannerItem } from "../../components/partials/deherobanner/DeHeroBanner.types";

import heroBanner from "../../assets/gallery/aboutpage/banner.webp";

import { IntroSection } from "./components/introsection/IntroSection";
import { MVVSection } from "./components/mvvsection/MVVSection";

export function AboutPage() {

    const banners: IBannerItem[] = [
        {
            img: heroBanner,
            eyebrow: "Pixel Play",
            title: "Sobre nós",
            description: "Criando mundos, conectando jogadores",
        },
    ];

    return (
        <Grid component="main" container size={12}>
            <DeHeroBanner
                banners={banners}
            />
            <IntroSection 
                
            />
            <MVVSection />
        </Grid>
    );
};