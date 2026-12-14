import {Deck} from '@revealjs/react';
import 'reveal.js/reveal.css';
import 'reveal.js/theme/black.css';
import {StartSlide} from "./slides/StartSlide.tsx";
import {PrinciplesTitleSlide} from "./slides/PrinciplesTitleSlide.tsx";
import {SingleResponsibilitySlide} from "./slides/SingleResponsibilitySlide.tsx";
import 'reveal.js/theme/serif.css'
import {MakeExistSlide} from "./slides/MakeExistSlide.tsx";
import {KISSSlide} from "./slides/KISSSlide.tsx";
import {NamingThingsSlide} from "./slides/NamingThingsSlide.tsx";
import {TipsAndTricksTitleSlide} from "./slides/TipsAndTricksTitleSlide.tsx";
import {DocumentationSlide} from "./slides/DocumentationSlide.tsx";
import {AIIsStupidSlide} from "./slides/AIIsStupidSlide.tsx";

export function Presentation() {
    return (
        <Deck>
            <StartSlide/>
            {/*PART I*/}
            <PrinciplesTitleSlide/>
            <SingleResponsibilitySlide/>
            <MakeExistSlide/>
            <KISSSlide/>
            <NamingThingsSlide/>
            {/*PART II*/}
            <TipsAndTricksTitleSlide/>
            <DocumentationSlide/>
            <AIIsStupidSlide/>
        </Deck>
    );
}