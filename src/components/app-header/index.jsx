import React, {memo} from 'react';
import {HeaderWrapper} from "@/components/app-header/style.js";
import HeaderRight from "@/components/app-header/c-cpns/header-right/index.jsx";
import HeaderCenter from "@/components/app-header/c-cpns/header-center/index.jsx";
import HeaderLeft from "@/components/app-header/c-cpns/header-left/index.jsx";

const Header = memo(() => {
    return (
        <HeaderWrapper>
            <HeaderLeft/>
            <HeaderCenter/>
            <HeaderRight/>
        </HeaderWrapper>
    );
});

export default Header;