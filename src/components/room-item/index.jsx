import React, {memo} from 'react';
import {RoomItemWrapper} from "@/components/room-item/style.js";
import {ValidationStrategy as PropTypes} from "@eslint/object-schema";
import {Rate} from "antd";

const RoomItem = memo((props) => {
    const {itemData} = props;
    return (
        <RoomItemWrapper>
            <div className="item">
                <div className="cover">
                    <img src={itemData.picture_url} alt=""/>
                </div>
                <div className="desc">{itemData.verify_info.messages.join(" · ")}</div>
                <div className="name">{itemData.name}</div>
                <div className="price">{itemData.price_format}/每晚</div>
                <div className="buttom">
                    <Rate disabled defaultValue={itemData.star_rating} className="star-rating"/>
                    <div className="count">{itemData.reviews_count}</div>
                    <div className="info">{itemData.bottom_info?.content}</div>
                </div>
            </div>
        </RoomItemWrapper>
    );
});

RoomItem.propTypes = {
    itemData: PropTypes.object
}

export default RoomItem;