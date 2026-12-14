import {Slide} from "@revealjs/react";

export function StartSlide() {
    return (
        <Slide>
            <h2>Programmeren</h2>
            <h4>Hoe doede da?</h4>
            <hr
                style={{
                    height: "5px",
                    width: "5em",
                    backgroundColor: "currentColor",
                    borderRadius: 5,
                    border: "none",
                }}
            />
            <h6>Een korte introductie door <a href="https://www.linkedin.com/in/stijn-similon-b86a27332/">Stijn Similon</a></h6>
        </Slide>
    )
}

