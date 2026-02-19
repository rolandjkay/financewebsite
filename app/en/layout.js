import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata = {
  title: "UK Medical Consulting for Chinese Clients",
  description:
    "Consulting and administrative support for Chinese patients seeking access to UK doctors and medical services."
};

export default function EnLayout({ children }) {
  return (
    <div className="page-container">
      <Header />
      <main className="page-main">{children}</main>
      <Footer />
    </div>
  );
}

