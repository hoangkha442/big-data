import { Waterfall } from "flame-chart-js";

export const datasample: Waterfall = {
    // Sample items can be added here
    items: [
        {
            name: 'Task A',
            intervals: 'task',
            timing: {
                'start': 0.000, // Start time in seconds as a string
                'end': 40.000, // End time in seconds as a string (40 seconds duration)
            },
        }, 
        {
            name: 'Network Operation',
            intervals: 'network',
            timing: {
                'start': 40.000, // Start time in seconds as a string (slightly offset from previous item)
                'end': 48.000, // End time in seconds as a string (slightly offset from previous item)
            },
        }, 
        {
            name: 'Data Analysis',
            intervals: 'task',
            timing: {
                'start': 4.000, // Start time in seconds as a string (slightly offset from previous item)
                'end': 38.000, // End time in seconds as a string (slightly offset from previous item)
            },
        }, {
            name: 'UI Rendering',
            intervals: 'render',
            timing: {
                'start': 6.000, // Start time in seconds as a string (slightly offset from previous item)
                'end': 37.000, // End time in seconds as a string (slightly offset from previous item)
            },
        }, {
            name: 'File I/O',
            intervals: 'io',
            timing: {
                'start': 8.000, // Start time in seconds as a string (slightly offset from previous item)
                'end': 36.000, // End time in seconds as a string (slightly offset from previous item)
            },
        },
    ],
    intervals: {
        // Define intervals for the waterfall chart
        'task': [
            {
                name: 'flowing',
                color: 'green',
                type: 'block',
                start: 'start',
                end: 'end',
                timeframeChart: true

            },
        ],
        'network': [{
            name: 'flowing',
            color: 'blue',
            type: 'block',
            start: 'start',
            end: 'end',
            timeframeChart: true

        },],
        'io': [{
            name: 'flowing',
            color: 'red',
            type: 'block',
            start: 'start',
            end: 'end',
        },],
        'render': [{
            name: 'flowing',
            color: 'yellow',
            type: 'block',
            start: 'start',
            end: 'end',
            timeframeChart: true

        },]
    }
}