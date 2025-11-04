import React, {memo, useEffect} from 'react';
import HomeWrapper from "@/views/home/style.js";
import HomeBanner from "@/views/home/c-cpns/home-banner/index.jsx";
import {shallowEqual, useDispatch, useSelector} from "react-redux";
import {fetchHomeDataAction} from "@/store/modules/home/index.js";
import SectionHeader from "@/components/section-header/index.jsx";
import RoomItem from "@/components/room-item/index.jsx";

const Home = memo(() => {

    const {goodPriceInfo} = useSelector((state) => ({
        goodPriceInfo: state.home.goodsPriceInfo
    }), shallowEqual)

    const dispatch = useDispatch()
    useEffect(() => {
        dispatch(fetchHomeDataAction())
    }, [dispatch])

    return (
        <HomeWrapper>
            {/*背景图*/}
            <HomeBanner/>
            <div className="content">
                <div className="good-price">
                    <SectionHeader title={goodPriceInfo?.title} subtitle={goodPriceInfo?.subtitle}/>
                    <ul className="room-list">
                        {
                           goodPriceInfo?.list.slice(0,8).map(item=>{
                                return <RoomItem itemData={item} key={item.id} />
                            })
                        }
                    </ul>
                </div>
            </div>
        </HomeWrapper>
    );
});

export default Home;