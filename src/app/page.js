import Image from "next/image";
import Navbar from "@/app/navbar/page";
import Footer from "@/app/footer/page";
import Homepagbackground from "./homebackground/page";

export default function Home() {
  return (
    <div>
     <Navbar />
     <Homepagbackground />
     <Footer />
    </div>
  );
}
