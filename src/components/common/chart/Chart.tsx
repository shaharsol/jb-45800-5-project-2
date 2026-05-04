//npm install chart.js@2.9.4
//npm install --save-dev @types/chart.js@2.9.36

import { useEffect, useRef } from "react";
import { Chart } from 'chart.js'
import './Chart.css';

const colors: string[] = import.meta.env.VITE_CHART_COLORS ? import.meta.env.VITE_CHART_COLORS.split(',').map((s: string) => s.trim()) : ['red', 'blue', 'green', 'orange', 'purple'];

type Props = {
    data: Record<string, number[]>;
    title: string;
};

export default function ChartComponent({ data, title }: Props) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const chartRef = useRef<Chart>(null);

    useEffect(() => {
        if (!canvasRef.current) return;

        // Config
        const styles = getComputedStyle(document.documentElement);
        const fontFamily = styles.getPropertyValue('--font-family');
        const fontSizeTitle = parseInt(styles.getPropertyValue('--font-size-large'));
        const fontSizeLegend = parseInt(styles.getPropertyValue('--font-size-medium'));

        // Set up
        Chart.defaults.global.defaultFontFamily = fontFamily;
        Chart.defaults.global.defaultFontSize = fontSizeLegend;
        chartRef.current = new Chart(canvasRef.current, {
            type: 'line',
            data: {
                labels: [],
                datasets: [],
            },
            options: {
                animation: {
                    duration: 0,
                },
                legend: {
                    display: true,
                },
                title: {
                    display: true,
                    text: title,
                    fontFamily: fontFamily,
                    fontSize: fontSizeTitle,
                },
                scales: {
                    xAxes: [{
                        gridLines: { drawOnChartArea: false }
                    }],
                    yAxes: [{
                        ticks: { beginAtZero: false }
                    }]
                }
            }
        });
    }, []);

    useEffect(() => {
        if (!canvasRef.current) return;

        const chart = chartRef.current;
        const labelsLength = Object.values(data)[0]?.length || 0;
       
        chart!.data.labels = [...Array(labelsLength).keys()].map(i => i + 1);
        chart!.data.datasets = Object.entries(data).map(([symbol, values], index) => ({
            label: symbol,
            data: values,
            borderColor: colors[index % colors.length],
            fill: false,
            type: 'line',
        }));
       
        chart!.update();
    }, [data]);

    return (
        <canvas ref={canvasRef} className="Chart" />
    );
}