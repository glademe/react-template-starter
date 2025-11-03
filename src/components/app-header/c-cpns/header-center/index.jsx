import React, { memo } from 'react';
import {HeaderCenterWrapper} from "@/components/app-header/c-cpns/header-center/style.js";
import IconSearchBar from "@/assets/svg/icon-search-bar.jsx";

const HeaderCenter = memo(() => {
    return (
        <HeaderCenterWrapper>
          <div className="text">搜索房源和体验</div>
          <div className="search">
              <IconSearchBar/>
          </div>
        </HeaderCenterWrapper>
    );
});

export default HeaderCenter;