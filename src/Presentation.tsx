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

export function Presentation() {
    return (
        <Deck>
            <StartSlide/>
            <PrinciplesTitleSlide/>
            <SingleResponsibilitySlide/>
            <MakeExistSlide/>
            <KISSSlide/>
            <NamingThingsSlide/>
        </Deck>
    );
}