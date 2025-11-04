import React, {memo} from 'react';
import {SectionHeaderWrapper} from "@/components/section-header/style.js";
import {ValidationStrategy as PropTypes} from "@eslint/object-schema";

const SectionHeader = memo((props) => {
    const {title, subtitle} = props

    return (
        <SectionHeaderWrapper>
            <div className="title">{title}</div>
            <div className="subtitle">{subtitle}</div>
        </SectionHeaderWrapper>
    );
});

SectionHeader.propTypes = {
    title: PropTypes.string,
    subtitle: PropTypes.string,
}


export default SectionHeader;