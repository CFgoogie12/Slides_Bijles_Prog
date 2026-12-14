import {Slide} from "@revealjs/react";

export function NamingThingsSlide() {
    return (
        <Slide>
            <h3>Het moeilijkste van allemaal</h3>

            <h5 className="fragment fade-up">Naming Things</h5>
            <div className="quote-box fragment fade-up">
                <blockquote className="quote-text">
                    "There are only two hard things in Computer Science: cache invalidation and Naming Things."
                </blockquote>
                <p className="quote-author">— Phil Karlton</p>
            </div>
        </Slide>
    )
}

