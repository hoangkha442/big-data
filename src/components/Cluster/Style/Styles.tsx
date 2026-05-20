import { createStyles, makeStyles } from '@mui/styles';

const useStyles = makeStyles(() =>
    createStyles({
        container: {
            color: '#ffffff',
            background: '#9cacb4',
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'center',
            height: '100%',
            width: '100%',
            fontWeight: '600',
            fontSize: '15px',
            padding: '5px',
        },
        container2: {
            color: '#ffffff',
            background: '#04d494',
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'center',
            height: '100%',
            width: '90%',
            fontWeight: '600',
            fontSize: '15px',
            padding: '5px',
        },
        container3: {
            color: '#ffffff',
            background: '#34546c',
            display: 'flex',
            alignItems: 'center',
            height: '100%',
            width: '100%',
            fontWeight: '600',
            fontSize: '15px',
        },
        information: {
            color: '#ffffff',
            background: '#34546c',
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'center',
            height: '100%',
            width: '100%',
            fontSize: '15px',
            padding: '5px',
        },
        information2: {
            color: '#ffffff',
            background: '#34546c',
            alignItems: 'center',
            padding: '5px',
        },
        information3: {
            color: '#ffffff',
            background: '#34546c',
            display: 'inline-block',
            width: '50%',
            alignItems: 'center',
            padding: '5px',
        },
        information4: {
            color: '#ffffff',
            background: '#34546c',
            display: 'inline-block',
            alignItems: 'center',
            padding: '5px',

        },
        section: {
            display: 'flex',
            justifyContent: 'space-evenly',
            alignContent: 'center',
        },
        part: {
            display: 'block',
            justifyContent: 'center',
            alignItems: 'center',
            margin: '5px',
        },
        part2: {
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'flex-start',
        },
        element: {
            display: 'flex',
            justifyContent: 'center',
            alignItems: ' center',
            alignContent: 'center',
        },

    })
);

export default useStyles;
