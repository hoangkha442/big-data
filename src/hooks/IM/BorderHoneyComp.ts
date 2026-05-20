export function BorderHoneyComp(radius: number, interval: number) {
    const result: string[] = ['', '', '', '', '', ''];
    for (let y = 0; y <= 60; y = y + interval) {
        const yA = radius / Math.cos(30 * Math.PI / 180) - radius * Math.cos((30 - y) * Math.PI / 180)
        const xA = 50 - radius * Math.sin((30 - y) * Math.PI / 180)
        const yB = 25 + radius / 2 - Math.sin((60 - y) * Math.PI / 180) * radius
        const xB = 100 - radius + radius * Math.cos((60 - y) * Math.PI / 180);
        const yC = 75 - radius / 2 + Math.sin(y * Math.PI / 180) * radius;
        const xC = 100 - radius + radius * Math.cos((y) * Math.PI / 180);
        const xD = 50 - radius * Math.sin((y - 30) * Math.PI / 180);
        const yD = 100 - yA;
        const xE = radius - radius * Math.cos((60 - y) * Math.PI / 180);
        const yE = 75 - radius / 2 + Math.sin((60 - y) * Math.PI / 180) * radius;
        const xF = 100 - xC;
        const yF = 25 + radius / 2 - Math.sin((y) * Math.PI / 180) * radius;

        result[0] = result[0] + ` ${xA}% ${yA}%${y + interval > 60 ? '' : ','}`;
        result[1] = result[1] + ` ${xB}% ${yB}%${y + interval > 60 ? '' : ','}`;
        result[2] = result[2] + ` ${xC}% ${yC}%${y + interval > 60 ? '' : ','}`;
        result[3] = result[3] + ` ${xD}% ${yD}%${y + interval > 60 ? '' : ','}`;
        result[4] = result[4] + ` ${xE}% ${yE}%${y + interval > 60 ? '' : ','}`;
        result[5] = result[5] + ` ${xF}% ${yF}%${y + interval > 60 ? '' : ','}`;
    }
    const polygon = result.join()
    return polygon
}
