import { createRoot } from "react-dom/client";
import HelloWorld from "./HelloWorld";
import './custom.css';
import Container from "./container";

createRoot(document.getElementById("root"))
    .render(
        <div>
           <Container>
                < HelloWorld/>
           </Container>
                      

           

        </div>
        
    )