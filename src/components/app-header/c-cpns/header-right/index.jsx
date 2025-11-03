import React, {memo} from 'react';
import {HeaderRightWrapper} from "@/components/app-header/c-cpns/header-right/style.js";
import IconGlobal from "@/assets/svg/icon-global.jsx";
import IconProfileMenu from "@/assets/svg/icon-profile-menu.jsx";
import IconProfileAvatar from "@/assets/svg/icon-profile-avatar.jsx";

const HeaderRight = memo(() => {
    return (
        <HeaderRightWrapper>
            <div className="btns">
                <div className="btn">登录</div>
                <div className="btn">注册</div>
                <div className="btn">
                    <IconGlobal/>
                </div>
            </div>
            <div className="profiles">
                <IconProfileMenu/>
                <IconProfileAvatar/>
            </div>
        </HeaderRightWrapper>
    );
});

export default HeaderRight;