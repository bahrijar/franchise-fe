/* eslint-disable react-hooks/exhaustive-deps */
// material-ui
import { Button, Typography } from '@mui/material';
import axios from 'axios';
import { URL_API } from 'core/constant';
import { useEffect, useState } from 'react';

// project imports
import MainCard from 'ui-component/cards/MainCard';

// ==============================|| SAMPLE PAGE ||============================== //

const SamplePage = () => {
    const [test, setTest] = useState({
        number1: 0,
        number2: 0
    });

    const get = () => {
        // AXIOS
        // console.log('@GETTT');
    };

    const deleteData = (id) => {
        // HIT API
        const res = {
            status: 200
        };

        if (res.status === 200) {
            get();
        }
    };

    useEffect(() => {
        // const getBrandAll = async (cb) => {
        axios({
            method: 'GET',
            url: `${URL_API}/brands?populate=Upload`
        }).then((result) => {
            // setTest(1);
        });

        // };
    }, []);

    // useEffect(() => {
    //     console.log(test, '@TESSTTT2');

    //     // return () => {
    //     //     second;
    //     // };
    // }, [test?.number2]);

    // useEffect(() => {
    //     const intervals = setInterval(() => {
    //         console.log(test?.number1);
    //     }, 1000);

    //     return () => {
    //         setTest({ ...test, number1: 0 });
    //     };
    // }, []);

    return (
        <MainCard title="Sample Card">
            {/* {a} */}
            {test.number1}
            <br />
            {test.number2}
            {/* <Typography variant="body2">
                Lorem ipsum dolor sit amen, consenter nipissing eli, sed do elusion tempos incident ut laborers et doolie magna alissa. Ut
                enif ad minim venice, quin nostrum exercitation illampu laborings nisi ut liquid ex ea commons construal. Duos aube grue
                dolor in reprehended in voltage veil esse colum doolie eu fujian bulla parian. Exceptive sin ocean cuspidate non president,
                sunk in culpa qui officiate descent molls anim id est labours.
            </Typography> */}

            <Button onClick={() => setTest({ ...test, number1: test.number1 + 1 })}>Tambah number 1</Button>
            <Button onClick={() => setTest({ ...test, number2: test.number2 + 1 })}>Tambah number 2</Button>
            {/* <Button onClick={() => deleteData()}>Tambah number 2</Button> */}
        </MainCard>
    );
};

export default SamplePage;
