import Home from "./pages/Home";
import SmoothScroll from "./components/SmoothScroll";
import CustomCursor from "./components/CustomCursor";

export default function App() {
  return (
    <SmoothScroll>
      <CustomCursor />
      <Home />
    </SmoothScroll>
  );
}
