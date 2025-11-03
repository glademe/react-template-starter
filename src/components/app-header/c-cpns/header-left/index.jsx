import React, {memo} from 'react';
import {HeaderLeftWrapper} from "@/components/app-header/c-cpns/header-left/style.js";
import IconLogo from "@/assets/svg/icon_logo.jsx";

const HeaderLeft = memo(() => {
    return (
        <HeaderLeftWrapper>
            <IconLogo/>
        </HeaderLeftWrapper>
    );
});

export default HeaderLeft;