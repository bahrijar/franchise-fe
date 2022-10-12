/* eslint-disable radix */
import { Grid } from '@mui/material';
import { gridSpacing } from 'store/constant';
import { useEffect, useState } from 'react';
import useProfile from '../../../hooks/useProfile';
import TotalOrderLineChartCard from '../Default/TotalOrderLineChartCard';
import { URL_API } from '../../../core/constant';
import axios from 'axios';
// material-ui
import { useTheme, styled } from '@mui/material/styles';
import toRupiah from 'utils/toRupiah';
import TotalLineChartCard from './TotalLineChartCard';

const DashboardSeller = () => {
    const [summarys, setSummarys] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [profile] = useProfile();

    const [statisticsOrder, setStatisticsOrder] = useState([]);

    const [groupBy, setGroupBy] = useState('thisMonth');

    const getSummarys = async () => {
        try {
            const result = await axios({
                method: 'GET',
                url: `${URL_API}/summary/seller`,
                headers: {
                    Authorization: `Bearer ${profile.jwt}`
                }
            });
            if (result.status === 200) {
                const { data } = result.data;

                setSummarys(data);
                // console.log(data);
                setIsLoading(false);
            }
        } catch (err) {
            console.log(err);
        }
    };

    const getStatistics = async () => {
        try {
            const result = await axios({
                method: 'GET',
                url: `${URL_API}/summary/seller/statistics?groupBy=${groupBy}`,
                headers: {
                    'Content-Type': 'multipart/form-data',
                    Authorization: `Bearer ${profile.jwt}`
                }
            });
            if (result.status === 200) {
                const { data } = result.data;

                setStatisticsOrder(data);
                // console.log(data);
            }
            setIsLoading(false);
        } catch (err) {
            console.log(err);
            setIsLoading(false);
        }
    };

    useEffect(() => {
        setIsLoading(true);
        getSummarys();
    }, []);

    useEffect(() => {
        getStatistics();
    }, [groupBy]);

    const theme = useTheme();

    return (
        <Grid container spacing={gridSpacing}>
            <Grid item xs={12}>
                <Grid container spacing={gridSpacing}>
                    <Grid item lg={4} md={6} sm={6} xs={12}>
                        <TotalOrderLineChartCard
                            value={summarys.totalProducts}
                            text="Total Product"
                            style={{
                                background: `linear-gradient(210.04deg, ${theme.palette.warning.dark} -50.94%, rgba(144, 202, 249, 0) 83.49%)`
                            }}
                        />
                    </Grid>
                    <Grid item lg={4} md={6} sm={6} xs={12}>
                        <TotalOrderLineChartCard value={summarys.totalOrders} text="Total Order" />
                    </Grid>
                    <Grid item lg={4} md={6} sm={6} xs={12}>
                        <TotalOrderLineChartCard value={toRupiah(parseInt(summarys.totalIncome) || 0)} text="Saldo Pendapatan" />
                    </Grid>
                </Grid>
            </Grid>

            <Grid item xs={12}>
                <Grid container spacing={gridSpacing}>
                    <Grid container direction="row" rowGap={3} item xs={12} md={12}>
                        <Grid item xs={12} md={12}>
                            <TotalLineChartCard
                                isLoading={isLoading}
                                data={statisticsOrder}
                                groupBy={groupBy}
                                setGroupBy={(value) => {
                                    if (value !== undefined) {
                                        setGroupBy(value);
                                    }
                                }}
                            />
                        </Grid>
                        {/* <Grid item xs={12} md={12}>
                            <NewUserCard isLoading={isLoading} data={users} />
                        </Grid> */}
                    </Grid>
                </Grid>
            </Grid>
        </Grid>
    );
};

export default DashboardSeller;
