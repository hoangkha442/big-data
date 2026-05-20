import { useEffect, useState } from "react";
import "./styles.css";
import { THEME_COLOR_GREEN_1, THEME_COLOR_GREEN_2, THEME_COLOR_GREEN_3 } from "@pigdata/constants/ThemeConstant";

type BtnProps = {
    duration: number;
    colors?: string;
    text1: string;
    text2: string;
}

export default function Loader() {
    return (
        <div className="flex justify-center items-center h-full bg-gray-300 bg-opacity-20 w-full ">
            <Btn text1="L" duration={800} text2="P" colors={THEME_COLOR_GREEN_1} />
            <Btn text1="O" duration={1000} text2="I" colors={THEME_COLOR_GREEN_1} />
            <Btn text1="A" duration={1200} text2="G" colors={THEME_COLOR_GREEN_1} />
            <Btn text1="D" duration={1400} text2='D' colors={THEME_COLOR_GREEN_1} />
            <Btn text1="I" duration={1600} text2='A' colors={THEME_COLOR_GREEN_1} />
            <Btn text1="N" duration={1800} text2='T' colors={THEME_COLOR_GREEN_1} />
            <Btn text1="G" duration={2000} text2='A' colors={THEME_COLOR_GREEN_1} />
        </div>
    );
}

function Btn(props: BtnProps) {
    let [on, setOn] = useState(false);
    const [classProps, setClassProps] = useState('red');
    const [isFirstTimeout, setIsFirstTimeout] = useState(true);


    useEffect(() => {
        const timeoutDuration = isFirstTimeout ? (props.duration || 200) : 1000;
        const timeout = setTimeout(() => {
            setOn(prevOn => !prevOn);
            setIsFirstTimeout(false);
        }, timeoutDuration);


        if (on) {
            switch (props.colors) {
                case THEME_COLOR_GREEN_1: setClassProps(`bg-light-hover top-5`); break
                case 'blue': setClassProps('bg-blue-300 top-5'); break
                case 'pink': setClassProps('bg-pink-300 top-5'); break
                case 'orange': setClassProps('bg-orange-300 top-5'); break
                case 'green': setClassProps('bg-green-300 top-5'); break
                case 'purple': setClassProps('bg-purple-300 top-5'); break
                default: setClassProps('bg-red-300 top-5'); break
            }
        } else setClassProps('bg-light-green top-0')
        return () => clearTimeout(timeout);

    }, [on, isFirstTimeout, props.duration]);


    return (
        <div
            className={`w-10 p-2 m-2 border-0px rounded duration-300 text-center relative text-white ${classProps}
                }`}
        // onClick={() => toggle()}
        >
            {on ? props.text2 || "*" : props.text1}
        </div>
    );
}
