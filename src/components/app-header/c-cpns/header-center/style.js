import styled from "styled-components";


export const HeaderCenterWrapper = styled.div`
    height: 48px;
    width: 300px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 16px;
    border-radius: 24px;
    cursor: pointer;
    border: 1px solid #ddd;
    transition: box-shadow 0.2s linear;
    .text {
        color: #222;

        font-weight: 600;
    }

    .search {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background-color: ${props=> props.theme.color.primaryColor};
    }
    &:hover{
        box-shadow: 0 2px 4px rgba(0,0,0,0.18);
    }
`


