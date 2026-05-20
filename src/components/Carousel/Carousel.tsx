import { Button } from 'antd';
import React, { ReactNode, useEffect } from 'react'
import { CaretLeftOutlined, CaretRightOutlined } from '@ant-design/icons'
import './styles.css'
import { THEME_COLOR_WHITE_2 } from '@pigdata/constants/ThemeConstant';

type CarouselProps = {
  id: number,
  bgColor?: string,
  content?: ReactNode,
  title?: ReactNode,
  desc?: string,
}

type Props = {
  data: CarouselProps[],
  activeSlide: number,
  state: string,
  count: number
}

const Carousel = (props: Props) => {
  const [activeSlide, setactiveSlide] = React.useState(props.activeSlide);

  const next = () => {
    activeSlide < props.data.length - 1 && setactiveSlide(activeSlide + 1);
    if (activeSlide === props.data.length - 1) {
      setactiveSlide(0)
    }
  };

  useEffect(() => {
    if (props.state === 'next') {
      next()
    }
    else if (props.state === 'prev') {
      prev()
    }
  }, [props.count])

  const prev = () => {
    activeSlide > 0 && setactiveSlide(activeSlide - 1)
    if (activeSlide === 0) {
      setactiveSlide(props.data.length - 1)
    }
  };

  const getStyles = (index: number) => {
    if (activeSlide === index)
      return {
        opacity: 1,
        transform: "translateX(0px) translateZ(0px)",
        zIndex: 10
      };
    else if (activeSlide - 1 === index)
      return {
        opacity: 1,
        transform: "translateX(-24vw) translateZ(-250px)",
        zIndex: 9
      };
    else if (activeSlide + 1 === index)
      return {
        opacity: 1,
        transform: "translateX(24vw) translateZ(-250px) ",
        zIndex: 9
      };
    else if (activeSlide - 2 === index)
      return {
        opacity: 1,
        transform: "translateX(-48vw) translateZ(-500px) ",
        zIndex: 8
      };
    else if (activeSlide + 2 === index)
      return {
        opacity: 1,
        transform: "translateX(48vw) translateZ(-500px) ",
        zIndex: 8
      };
    else if (index < activeSlide - 2)
      return {
        opacity: 0,
        transform: "translateX(-48vw) translateZ(-500px) ",
        zIndex: 7
      };
    else if (index > activeSlide + 2)
      return {
        opacity: 0,
        transform: "translateX(48vw) translateZ(-500px) ",
        zIndex: 7
      };
  };


  return (
    <>
      <div className="carfu-slideC">
        {props.data.map((item, i) => (
          <React.Fragment key={item.id}>
            <div
              className="carfu-slide"
              onClick={() => {
                setactiveSlide(i)
              }}
              style={{
                background: item.bgColor ? item.bgColor : THEME_COLOR_WHITE_2,
                boxShadow: `0 5px 20px ${item.bgColor ? item.bgColor : THEME_COLOR_WHITE_2}30`,
                ...getStyles(i)
              }}
            >
              <div className='carfu-content' style={{ backgroundColor: item.content ? '#00000000' : 'white' }}>
                {item.content}
              </div>
              {item.desc && (<div className='carfu-description'>{item.desc} </div>)}
            </div>
            <div
              className="carfu-reflection"
              style={{
                background: `linear-gradient(to bottom, ${item.bgColor ? item.bgColor : THEME_COLOR_WHITE_2}40, transparent)`,
                ...getStyles(i)
              }}
            />
          </React.Fragment>
        ))}
      </div>
      <div className='carfu-btns'>
      </div>
    </>
  )
}

export default Carousel