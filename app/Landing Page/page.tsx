import Navbar from "./component/Navbar";
import Herosection from "./component/Herosection";
import Feature from "./component/Feature";
import Footer from "./component/Footer";

export default function LandingPage() {
  return (
    <main>
      <Navbar />
      <Herosection />
      <Feature />
      <Footer />
    </main>
  );
}