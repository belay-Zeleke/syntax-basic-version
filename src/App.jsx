import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes";
import ScrollToTop from "./components/common/ScrollToTop";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;





// About page
// Services page
// Projects page


// Testimonials section
// Footer
// Navigation                       
// Contact page
// Technology page
// Team page