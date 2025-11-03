import styled from "styled-components";


export const HeaderRightWrapper = styled.div`
    flex: 1;
    display: flex;
    padding-right: 24px;
    justify-content: flex-end;

    .btns {
        display: flex;
        align-items: center;
    }

    .btns .btn {
        height: 18px;
        line-height: 18px;
        box-sizing: content-box;
        padding: 12px 15px;
        cursor: pointer;
        border-radius: 22px;
    }

    .btns .btn:hover {
        background-color: #f5f5f5;
    }

    .profiles {
        display: flex;
        justify-content: space-evenly;
        align-items: center;
        width: 77px;
        height: 42px;
        box-sizing: border-box;
        border: 1px solid #ccc;
        color: #484848;
        border-radius: 25px;
        background-color: #fff;
        cursor: pointer;
    }
`


