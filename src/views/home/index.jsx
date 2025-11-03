import React, {memo} from 'react';
import HomeWrapper from "@/views/home/style.js";
import HomeBanner from "@/views/home/c-cpns/home-banner/index.jsx";

const Home = memo(() => {
    return (
        <HomeWrapper>
            <HomeBanner/>
        </HomeWrapper>
    );
});

export default Home;