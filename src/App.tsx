import { AppleBasket } from "./components/AppleBasket";
import { AppleButton } from "./components/AppleButton";
import { MovieList } from "./components/MovieList";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Zustand Testi</h1>
      <AppleButton />
      <AppleBasket />
      <hr />
      <MovieList />
    </div>
  );
}

export default App;
