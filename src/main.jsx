import { createRoot } from "react-dom/client";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "@fontsource/jost/300.css";
import "@fontsource/poiret-one/400.css";

import "./index.css";
import Landing from "./landing";

createRoot(document.getElementById("root")).render(<Landing />);
