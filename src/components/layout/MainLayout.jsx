import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import StickyCallButton from "./StickyCallButton.jsx";
import { navigationLinks } from "../../data/navigation.js";

function MainLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header
        logo="AIRVAULT"
        navigation={navigationLinks}
        tradeLabel="Trade enquiries"
        tradeHref="/contact"
      />

      <main className="flex-1">{children}</main>

      <Footer
        logo="AIRVAULT"
        navigation={navigationLinks}
        address="Guildford, NSW 2161, Australia"
        companyName="Advanced Air Parts Pty Ltd"
      />

      <StickyCallButton label="Call our team" />
    </div>
  );
}

export default MainLayout;
