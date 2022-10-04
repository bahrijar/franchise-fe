/* eslint-disable react-hooks/exhaustive-deps */
// material-ui
import { Button, Typography } from '@mui/material';
import axios from 'axios';
import { URL_API } from 'core/constant';
import { useEffect, useState } from 'react';

// project imports
import MainCard from 'ui-component/cards/MainCard';

// ==============================|| SAMPLE PAGE ||============================== //

const Withdraw = () => {
    useEffect(() => {
        // const getBrandAll = async (cb) => {
        axios({
            method: 'GET',
            url: `${URL_API}/withdraws?populate=Upload`
        }).then((result) => {
            // setTest(1);
        });

        // };
    }, []);

    return (
        <MainCard title="Sample Card">
            <p>Test</p>
        </MainCard>
    );
};

export default Withdraw;
