import styled from "styled-components";


export const HeaderRightWrapper = styled.div`
    flex: 1;
    display: flex;
    color: ${props => props.theme.text.secondaryColor};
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
        transition: box-shadow 250ms linear;

        &:hover {
            box-shadow: 0 2px 4px rgba(0, 0, 0, .18);
        }
    }

    .panel {
        position: absolute;
        top: 70px;
        right: 0;
        width: 240px;
        background-color: #fff;
        border-radius: 10px;
        box-shadow: 0 0 6px rgba(0, 0, 0, 0.2);

        .top, .bottom {
            padding: 10px 0;

            .item {
                height: 40px;
                line-height: 40px;
                padding: 0 16px;
                &:hover {
                    background-color: #f5f5f5;
                }
            }
        }
        .top{
            border: 1px solid #ddd;
        }
    }
`


