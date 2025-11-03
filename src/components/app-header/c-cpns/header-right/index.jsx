import React, {memo, useEffect, useState} from 'react';
import {HeaderRightWrapper} from "@/components/app-header/c-cpns/header-right/style.js";
import IconGlobal from "@/assets/svg/icon-global.jsx";
import IconProfileMenu from "@/assets/svg/icon-profile-menu.jsx";
import IconProfileAvatar from "@/assets/svg/icon-profile-avatar.jsx";

const HeaderRight = memo(() => {
    const [showPanel, setShowPanel] = useState(false)

    useEffect(() => {
        function windowHandleClick() {
            setShowPanel(false)
        }

        window.addEventListener('click', windowHandleClick, true)
        return () => {
            window.removeEventListener('click', windowHandleClick,true)
        }
    }, [])

    function changePanelStatus() {
        setShowPanel(true)
    }

    return (
        <HeaderRightWrapper>
            <div className="btns">
                <div className="btn">登录</div>
                <div className="btn">注册</div>
                <div className="btn">
                    <IconGlobal/>
                </div>
            </div>
            <div className="profiles" onClick={changePanelStatus}>
                <IconProfileMenu/>
                <IconProfileAvatar/>
                {showPanel && (<div className="panel">
                    <div className="top">
                        <div className="item">注册</div>
                        <div className="item">登录</div>
                    </div>
                    <div className="bottom">
                        <div className="item">出租房源</div>
                        <div className="item">开展体验</div>
                        <div className="item">帮助</div>
                    </div>
                </div>)}
            </div>

        </HeaderRightWrapper>
    );
});

export default HeaderRight;