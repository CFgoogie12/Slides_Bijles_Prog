import {createRoot} from "react-dom/client";
import {StrictMode} from "react";
import {Presentation} from './Presentation';


createRoot(document.querySelector<HTMLDivElement>('#app')!).render(
    <StrictMode>
        <Presentation/>
    </StrictMode>
);