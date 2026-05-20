import { Box } from "@mui/material";
import React, { MouseEvent, useEffect, useRef } from "react";
import style from "./bannerCanvas.module.scss";

const TestReactFlow: React.FC = (): JSX.Element => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bannerRef = useRef(null);
  useEffect(() => {
    if (canvasRef.current && bannerRef.current) {
      const canvas = canvasRef.current;
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      const ctx = canvas.getContext("2d");
      const banner = bannerRef.current;
      if (ctx) {
        const dots: {
          x: number;
          y: number;
          size: number;
          color: string;
        }[] = [];
        const arrayColor = [
          "#34475e",
          "#6b7d87",
          "#4c250f",
          "#b18146",
          "#828157",
          "#594a2e",
          "#d4a347",
          "#d47647",
          "#e39a54",
          "#ebdab8",
        ];

        for (let i = 0; i < 42; i++) {
          dots.push({
            x: Math.floor(Math.random() * canvas.width),
            y: Math.floor(Math.random() * canvas.height),
            size: Math.random() * 3 + 6,
            color: arrayColor[Math.floor(Math.random() * arrayColor.length)],
          });
        }

        const drawBanner = () => {
          dots.forEach((dot) => {
            ctx.fillStyle = dot.color;
            ctx.beginPath();
            ctx.arc(dot.x, dot.y, dot.size, 0, Math.PI * 2);
            ctx.fill();
          });
        };
        drawBanner();

        banner.addEventListener("mousemove", (event: MouseEvent) => {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          drawBanner();
          let mouse = {
            x: event.pageX - banner.getBoundingClientRect().left,
            y: event.pageY - banner.getBoundingClientRect().top,
          };

          dots.forEach((dot) => {
            let distance = Math.sqrt(
              (mouse.x - dot.x) * (mouse.x - dot.x) +
                (mouse.y - dot.y) * (mouse.y - dot.y)
            );
            if (distance < 300) {
              ctx.strokeStyle = dot.color;
              ctx.lineWidth = 3;
              ctx.beginPath();
              ctx.moveTo(dot.x, dot.y);
              ctx.lineTo(mouse.x, mouse.y);
              ctx.stroke();
            }
          });
        });

        banner.addEventListener("mouseout", () => {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          drawBanner();
        });
      }
    }
  }, []);

  return (
    <Box ref={bannerRef} className={style.banner}>
      <canvas ref={canvasRef} id={style.bannerCanvas}></canvas>
      <Box sx={{ position: "absolute", top: 0, left: 0, width: "100%" }}></Box>
    </Box>
  );
};

export default TestReactFlow;
