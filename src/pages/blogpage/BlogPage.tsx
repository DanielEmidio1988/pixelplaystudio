import { Grid } from "@mui/material";
import DeHeroBanner from "../../components/partials/deherobanner/DeHeroBanner";
import { IBannerItem } from "../../components/partials/deherobanner/DeHeroBanner.types";

import heroBanner from "../../assets/gallery/blogpage/banner.webp";
import { useNavigate } from "react-router-dom";

import { PageGame } from "../gamedetailspage/GameDetailsPage.types";
import { routesMap } from "../../components/routercomponent/Routes";

export function BlogPage() {

    const navigation = useNavigate();

    const banners: IBannerItem[] = [
        {
            img: heroBanner,
            eyebrow: "News",
            title: "Blog",
            description: "Confira as últimas noticias sobre nosso universo",
        },
    ];

    return (
        <Grid component="main" container size={12}>
            <DeHeroBanner
                banners={banners}
            />
        </Grid>
    );
};