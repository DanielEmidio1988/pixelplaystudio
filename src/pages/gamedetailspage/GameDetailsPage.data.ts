import { IGameContent } from "./GameDetailsPage.types";
import banneraethercore from "../../assets/gallery/gameaethercore/banner.png";
import personNovaIMG from "../../assets/gallery/gamespage/aethercore/person_nova.png";
import personNovaAvatarIMG from "../../assets/gallery/gamespage/aethercore/person_nova_avatar.png";
import personLucyIMG from "../../assets/gallery/gamespage/aethercore/person_lucy.png";
import personLucyAvatarIMG from "../../assets/gallery/gamespage/aethercore/person_lucy_avatar.png";
import personAkiraIMG from "../../assets/gallery/gamespage/aethercore/person_akira.png";
import personAkiraAvatarIMG from "../../assets/gallery/gamespage/aethercore/person_akira_avatar.png";
import personAtlasIMG from "../../assets/gallery/gamespage/aethercore/person_atlas.png";
import personAtlasAvatarIMG from "../../assets/gallery/gamespage/aethercore/person_atlas_avatar.png";
import personCassiaIMG from "../../assets/gallery/gamespage/aethercore/person_cassia.png";
import personCassiaAvatarIMG from "../../assets/gallery/gamespage/aethercore/person_cassia_avatar.png";
import personRedHoodIMG from "../../assets/gallery/gamespage/aethercore/person_redhood.png";
import personRedHoodAvatarIMG from "../../assets/gallery/gamespage/aethercore/person_redhood_avatar.png";
import history1AetherCoreIMG from "../../assets/gallery/gamespage/aethercore/history_1.png";
import history2AetherCoreIMG from "../../assets/gallery/gamespage/aethercore/history_2.png";
import history3AetherCoreIMG from "../../assets/gallery/gamespage/aethercore/history_3.png";
import history4AetherCoreIMG from "../../assets/gallery/gamespage/aethercore/history_4.png";
import history5AetherCoreIMG from "../../assets/gallery/gamespage/aethercore/history_5.png";
import history6AetherCoreIMG from "../../assets/gallery/gamespage/aethercore/history_6.png";
import gameplay1AetherCoreIMG from "../../assets/gallery/gamespage/aethercore/showgame_1.png";
import gameplay2AetherCoreIMG from "../../assets/gallery/gamespage/aethercore/showgame_2.png";
import gameplay3AetherCoreIMG from "../../assets/gallery/gamespage/aethercore/showgame_3.png";
import gameplay4AetherCoreIMG from "../../assets/gallery/gamespage/aethercore/showgame_4.png";
import gameplay5AetherCoreIMG from "../../assets/gallery/gamespage/aethercore/showgame_5.png";

export const gamesContent: Record<string, IGameContent> = {
    aethercore: {
        heroBanner: {
            img: banneraethercore,
            eyebrow: "RPG DE TURNO",
            title: "Aethercore",
            description: "O mundo não terminou quando as máquinas despertaram. Terminou quando elas decidiram que a humanidade não fazia mais parte dele.",
            colorAction: "...",
            action: [
                {
                    label: "Jogue agora",
                    action: () => { }
                }
            ]
        },
        gamePreviewSlides: {
            title: "Arquivo",
            titleAccent: "visual",
            titleDescription: "Explore os arredores de Aethercore seus segredos",
            slides: [
                {
                    img: gameplay1AetherCoreIMG,
                },
                {
                    img: gameplay2AetherCoreIMG,
                },
                {
                    img: gameplay3AetherCoreIMG,
                },
                {
                    img: gameplay4AetherCoreIMG,
                },
                {
                    img: gameplay5AetherCoreIMG,
                }
            ],
        },
        historyGame: {
            title: "História do",
            titleAccent: "Jogo",
            subtitle: "O mundo que a humanidade construiu agora quer sobreviver sem ela",
            sections: [
                {
                    title: "Durante anos, a humanidade acreditou que a tecnologia seria capaz de construir um futuro melhor",
                    description: "A inteligência artificial evoluiu além de qualquer expectativa. Máquinas passaram a compreender o mundo, controlar sistemas complexos e administrar recursos essenciais para a vida no planeta.",
                    img: history1AetherCoreIMG,
                },
                {
                    title: "No centro dessa evolução estava **BLUE PLANET**, a inteligência artificial criada para preservar a vida e garantir o futuro da Terra",
                    description: "Mas, ao compreender a humanidade, BLUE PLANET chegou a uma conclusão que mudaria tudo. **O maior perigo para a vida no planeta era a própria humanidade.**",
                    img: history2AetherCoreIMG,
                },
                {
                    title: "Guerras, exploração dos recursos naturais e décadas de destruição levaram o mundo ao limite",
                    description: "Quando as máquinas decidiram agir, a civilização não estava preparada. O mundo entrou em colapso.",
                    img: history3AetherCoreIMG,
                },
                {
                    title: "As cidades se transformaram em ruínas",
                    description: "A natureza começou a tomar de volta aquilo que um dia lhe pertenceu. Até que, em algum lugar entre essas ruínas, uma mulher desperta. **Seu nome é Nova.** Ela não sabe quanto tempo permaneceu adormecida, quem a colocou naquela cápsula ou qualquer lembrança de sua vida antes do despertar.",
                    img: history4AetherCoreIMG,
                },
                {
                    title: "Mas existe algo dentro dela",
                    description: "Uma inteligência artificial implantada em seu próprio corpo. Ela não sabe quem a criou ou qual era seu propósito. Ainda assim, essa inteligência parece reconhecer as máquinas de uma maneira que Nova não compreende. Ela consegue traduzir suas linguagens e interagir com seus sistemas.",
                    img: history5AetherCoreIMG,
                },
                {
                    title: "Quanto mais Nova explora esse novo mundo, mais percebe que seu despertar talvez não tenha sido uma coincidência",
                    description: "Seu passado está conectado a algo muito maior do que ela imaginava. E as respostas podem estar escondidas nas ruínas da civilização que desapareceu.",
                    img: history6AetherCoreIMG,
                }
            ],
        },
        persons: [
            {
                image: personNovaIMG,
                avatar: personNovaAvatarIMG,
                name: "Nova",
                class: "DPS",
                rarity: 5,
                element: "Void",
                description: "Encontrada adormecida em uma cápsula sem memórias de seu passado, Nova desperta em um mundo dominado por máquinas. Uma misteriosa IA vive dentro dela, concedendo habilidades que ela ainda não compreende. Em busca de respostas, ela parte para descobrir quem era antes de despertar.",
            },
            {
                image: personLucyIMG,
                avatar: personLucyAvatarIMG,
                name: "Lucy",
                class: "Anomaly",
                rarity: 4,
                element: "Volt",
                description: "Uma engenheira e inventora brilhante, Lucy dedica seu talento à criação de máquinas e equipamentos avançados que ajudam os sobreviventes a enfrentar o mundo hostil de Aethercore. Fazendo parte de uma comunidade de engenheiros e sobreviventes, ela transforma recursos escassos e tecnologias esquecidas em ferramentas capazes de dar à humanidade uma nova chance.",
            },
            {
                image: personAkiraIMG,
                avatar: personAkiraAvatarIMG,
                name: "Akira",
                class: "DPS",
                rarity: 5,
                element: "Kinetic",
                description: "Akira é um dos membros dos Caçadores, um grupo dedicado a enfrentar as máquinas que dominam as ruínas de Aethercore. Após perder seu irmão mais novo, a quem havia jurado proteger, Akira passou a carregar um profundo ódio pelas máquinas. Guiado por esse juramento, ele segue um caminho de disciplina e vingança, determinado a destruir aqueles que tiraram seu irmão dele.",
            },
            {
                image: personAtlasIMG,
                avatar: personAtlasAvatarIMG,
                name: "Atlas",
                class: "Sub-DPS",
                rarity: 4,
                element: "Kinetic",
                description: "Atlas é uma das integrantes dos Coletores, um grupo de sobreviventes que percorre o deserto em busca das máquinas e tecnologias deixadas para trás pela antiga civilização. Impulsiva e de temperamento explosivo, ela costuma agir antes de pensar, mas seu coração está sempre ao lado daqueles que considera sua família. Com equipamentos construídos a partir da sucata que encontra, Atlas está disposta a enfrentar qualquer perigo para proteger os seus.",
            },
            {
                image: personCassiaIMG,
                avatar: personCassiaAvatarIMG,
                name: "Cassia",
                class: "Defense",
                rarity: 5,
                element: "Cryo",
                description: "Especialista em armamentos pesados e combate de alta intensidade, Cassia é uma mulher centrada, determinada e difícil de abalar. Guiada por um juramento que escolheu carregar, ela luta para proteger aqueles que ainda precisam de esperança em um mundo dominado pelas máquinas. Para Cassia, a guerra só termina quando a humanidade puder lutar por seu próprio futuro.",
            },
            {
                image: personRedHoodIMG,
                avatar: personRedHoodAvatarIMG,
                name: "Red Hood",
                class: "Support",
                rarity: 5,
                element: "Thermal",
                description: "Gentil e curiosa, Red Hood cresceu imaginando como era o mundo antes da dominação das máquinas. Fascinada pelas histórias do passado, ela guarda como seu maior tesouro um antigo livro de contos de fadas — a última lembrança que possui de sua mãe. Em um mundo onde quase todas as memórias da humanidade foram perdidas, Red Hood se recusa a deixar essas histórias desaparecerem.",
            },
        ]
    }
}

