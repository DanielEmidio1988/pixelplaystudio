import { Grid } from "@mui/material";
import DeHeroBanner from "../../components/partials/deherobanner/DeHeroBanner";
import DeGamesSection from "../../components/partials/degamesection/DeGameSection";
import AboutSection from "./components/aboutsection/AboutSection";
import DeNewsSection from "../../components/partials/denewssection/DeNewsSection";
import DeEventsSection from "../../components/partials/deeventssection/DeEventsSection";
import { IBannerItem } from "../../components/partials/deherobanner/DeHeroBanner.types";

import heroBackgroundAethercore from "../../assets/gallery/homepage/herobannerhome_aethercore.png";
import heroBackgroundTwilightNexus from "../../assets/gallery/homepage/herobannerhome_twilightnexus.png";
import heroBackgroundRift from "../../assets/gallery/homepage/herobannerhome_rift.png";
import heroBackgroundLumina from "../../assets/gallery/homepage/herobannerhome_Lumina.png";
import { useNavigate } from "react-router-dom";

import { PageGame } from "../gamedetailspage/GameDetailsPage.types";
import { routesMap } from "../../components/routercomponent/Routes";

export function HomePage() {

    const navigation = useNavigate();

    const banners: IBannerItem[] = [
        {
            img: heroBackgroundAethercore,
            eyebrow: "Live Event: Eclipse da Mente",
            title: "AETHERCORE",
            subtitle: "v1.8",
            description: "O Loop Zero começou! Enfrente simulações corrompidas por Host Zero/9.",
            action: [
                {
                    action: () => navigation(`${routesMap.games}/${PageGame.aethercore}`),
                    label: "Jogar Agora",
                },
                {
                    action: () => { },
                    label: "Ver Detalhes do Evento",
                }
            ],
        },
        {
            img: heroBackgroundTwilightNexus,
            eyebrow: "Atualização: A Memória de Outro Mundo",
            title: "TWILIGHT NEXUS",
            subtitle: "v2.3",
            description: "E se aquilo que você esqueceu ainda se lembrar de você?",
            action: [
                {
                    action: () => navigation(`${routesMap.games}/${PageGame.twilightnexus}`),
                    label: "Saiba mais",
                },
            ],
        },
        {
            img: heroBackgroundRift,
            eyebrow: "Atualização: Ecos da escuridão",
            title: "RIFT",
            subtitle: "v3.1",
            description: "Alguns monstros escondem segredos. Outros são a chave para desvendá-los.",
            action: [
                {
                    action: () => navigation(`${routesMap.games}/${PageGame.rift}`),
                    label: "Jogar agora",
                },
                {
                    action: () => navigation(`${routesMap.games}/${PageGame.rift}`),
                    label: "Saiba mais",
                },
            ],
        },
        {
            img: heroBackgroundLumina,
            eyebrow: "Atualização: O Chhamado das Feras",
            title: "LUMINA",
            subtitle: "v4.6",
            description: "Uma nova força atende ao chamado! Domine a classe Invocador, convoque criaturas extraordinárias e enfrente o exército de um dos temidos comandantes do Rei Arquidemonio.",
            action: [
                {
                    action: () => navigation(`${routesMap.games}/${PageGame.lumina}`),
                    label: "Jogar agora",
                },
                {
                    action: () => navigation(`${routesMap.games}/${PageGame.lumina}`),
                    label: "Saiba mais",
                },
            ],
        }
    ];

    return (
        <Grid component="main" container size={12}>
            <DeHeroBanner
                banners={banners}
            />
            <DeGamesSection />
            <AboutSection />
            <DeNewsSection />
            <DeEventsSection />
        </Grid>
    );
};