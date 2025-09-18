import "./App.css";
import Navbar from "./components/Navbar";
import TopNative from "./components/TopNative";
import AppBrew from "./components/AppBrew";
import BrewSwipe from "./components/BrewSwipe";
import AppbrewCard from "./components/BrewBanner";
import Home from "./components/Home";

function App() {
  return (
    <>
      <Navbar scrollThreshold={760} />

      <TopNative />
      <AppBrew />
      <BrewSwipe />
      <AppbrewCard />
      <Home />
    </>
  );
}

export default App;
