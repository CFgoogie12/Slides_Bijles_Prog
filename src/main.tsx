import {createRoot} from "react-dom/client";
import {Presentation} from './Presentation';


createRoot(document.querySelector<HTMLDivElement>('#app')!).render(
    <div style={{width: '100vw', height: '100vh'}}>
        <Presentation/>
    </div>
);