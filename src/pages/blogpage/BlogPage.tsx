import { Grid } from "@mui/material";
import DeHeroBanner from "../../components/partials/deherobanner/DeHeroBanner";
import { IBannerItem } from "../../components/partials/deherobanner/DeHeroBanner.types";

import heroBanner from "../../assets/gallery/blogpage/banner.webp";

export function BlogPage() {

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