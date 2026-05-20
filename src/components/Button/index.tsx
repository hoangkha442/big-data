import AntdButton, { ButtonProps } from 'antd/lib/button';
import styled from "styled-components";

interface StyledButtonProps extends ButtonProps {
    hoverColor?: string;
}

export const Button = styled(AntdButton) <StyledButtonProps>`
    && {
        background-color: ${(props) => props.color || '#003A40'};
        color: ${(props) => (props.color || '#003A40' === '#003A40' ? 'white' : 'inherit')};
        
        &:hover {
            background-color: ${(props) => props.hoverColor || '#004e54'} !important;
            color: ${(props) => (props.hoverColor ? 'white' : 'inherit')};
            border-color: #4D4D4F !important
        }
    }
`;
