import { Grid } from '@mui/material';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { gridSpacing } from 'store/constant';
import EarningCard from '../Default/EarningCard';
import { URL_API } from '../../../core/constant';
import axios from 'axios';
import TotalLineChartCard from './TotalLineChartCard';
import { getUserAll } from 'services/user';
import NewUserCard from './NewUserCard';

const DashboardAdmin = () => {
    const [summarys, setSummarys] = useState([]);
    const [users, setUsers] = useState([]);
    const [statisticsOrder, setStatisticsOrder] = useState([]);

    const [groupBy, setGroupBy] = useState('thisMonth');

    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const getSummarys = async () => {
        try {
            const result = await axios({
                method: 'GET',
                url: `${URL_API}/summary`
            });
            if (result.status === 200) {
                const { data } = result.data;

                setSummarys(data);
                // console.log(data);
            }
            setIsLoading(false);
        } catch (err) {
            console.log(err);
            setIsLoading(false);
        }
    };

    const getStatistics = async () => {
        try {
            const result = await axios({
                method: 'GET',
                url: `${URL_API}/summary/statistics?groupBy=${groupBy}`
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

    const getUsers = () => {
        getUserAll(
            {
                page: 1,
                limit: 7,
                count: 0,
                sort: '&sort=createdAt&direction=desc',
                search: ''
            },
            (result) => {
                const { data } = result;
                const res = data.map((value) => {
                    value = {
                        ...value,
                        image: null
                    };
                    if (value.Upload != null) {
                        value.image = value.Upload.path;
                    }
                    return value;
                });
                setUsers(res);
            }
        );
    };

    useEffect(() => {
        setIsLoading(true);
        getSummarys();
        getUsers();
    }, []);

    useEffect(() => {
        getStatistics();
    }, [groupBy]);

    return (
        <Grid container spacing={gridSpacing}>
            <Grid item xs={12}>
                <Grid container spacing={gridSpacing}>
                    <Grid item lg={3} md={3} sm={6} xs={12}>
                        <EarningCard value1={summarys.totalUsers} text1="Total User" />
                    </Grid>
                    <Grid item lg={3} md={3} sm={6} xs={12}>
                        <EarningCard value2={summarys.totalProducts} text2="Total Product" />
                        {/* <TotalIncomeDarkCard /> */}
                    </Grid>
                    <Grid item lg={3} md={3} sm={6} xs={12}>
                        <EarningCard value3={summarys.totalOrders} text2="Total Order" />
                        {/* <TotalIncomeLightCard /> */}
                    </Grid>
                    <Grid item lg={3} md={3} sm={6} xs={12}>
                        <EarningCard value4={summarys.totalBrand} text2="Total Brand" />
                        {/* <TotalOrderLineChartCard /> */}
                    </Grid>
                </Grid>
            </Grid>

            <Grid item xs={12}>
                <Grid container spacing={gridSpacing}>
                    <Grid container direction="row" rowGap={3} item xs={12} md={8}>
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
                    <Grid item xs={12} md={4}>
                        <NewUserCard isLoading={isLoading} data={users} />
                    </Grid>
                </Grid>
            </Grid>
        </Grid>
    );
};

export default DashboardAdmin;
