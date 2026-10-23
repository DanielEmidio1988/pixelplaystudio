import React from "react";
import { createBrowserRouter } from "react-router-dom";
import { SiteLayout } from "../../layout/site/Site";
import { HomePage } from "../../pages/homepage/HomePage";
import { GamesPage } from "../../pages/gamespage/GamesPage";
import { AboutPage } from "../../pages/aboutpage/AboutPage";
import { BlogPage } from "../../pages/blogpage/BlogPage";
import { GameDetailsPage } from "../../pages/gamedetailspage/GameDetailsPage";
import { DeGuardianRouter } from "../partials/deguardianrouter/DeGuardianRouter";

export const routesMap = {
    home: "/",
    games: "/nossos-jogos",
    about: "/sobre",
    gameDetails: "/nossos-jogos/:gameId",
    blog: "/blog",
    blogNotice: "/blog/:blogId",
}

export const validGames = [
    "aethercore",
    "lumina",
    "twilightnexus",
    "rift",
] as const;

export type GameSlug = typeof validGames[number];

export const routes = createBrowserRouter([
    {
        path: routesMap.home,
        element: React.createElement(SiteLayout),
        children: [
            {
                path: routesMap.home,
                element: React.createElement(HomePage),
            },
            {
                path: routesMap.games,
                element: React.createElement(GamesPage),
            },
            {
                path: routesMap.about,
                element: React.createElement(AboutPage),
            },
            {
                path: routesMap.gameDetails,
                element: React.createElement(GameDetailsPage),
            },
            {
                path: routesMap.blog,
                element: React.createElement(BlogPage),
            },
            {
                path: "*",
                element: React.createElement(DeGuardianRouter),
            },
            
        ]
    },
])