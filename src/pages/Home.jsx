import React from "react";
import HeroAnimeHeader from "../components/HeroAnimeHeader";
import CoverflowDemo from "../components/CoverflowDemo";
import CoverflowBestSellers from "../components/product/CoverflowBestSellers";
import DealsSection from "../components/product/DealsSection";
import HomeProducts12 from "../components/product/HomeProducts12";

export default function Home() {
    return (
        <div>
            <HeroAnimeHeader
                image={"https://picsum.photos/seed/animeHeader/2000/1200"}
                onShop={() => console.log("SHOP")}
                onViewDrop={() => console.log("VIEW DROP")}
            />
            <CoverflowBestSellers />
            <DealsSection />
            <HomeProducts12 />
            {/* باقي الصفحة تحت السلايدر */}
            {/* ... */}
        </div>
    );
}
