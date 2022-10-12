import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';

// material-ui
import { useTheme } from '@mui/material/styles';
import { Grid, MenuItem, Menu, Typography } from '@mui/material';

// third-party
import ApexCharts from 'apexcharts';
import Chart from 'react-apexcharts';

// project imports
import SkeletonTotalGrowthBarChart from 'ui-component/cards/Skeleton/TotalGrowthBarChart';
import MainCard from 'ui-component/cards/MainCard';
import { gridSpacing } from 'store/constant';
import MoreHorizOutlinedIcon from '@mui/icons-material/MoreHorizOutlined';

import { animate } from 'framer-motion';
import moment from 'moment';
import toRupiah from 'utils/toRupiah';

// ==============================|| DASHBOARD DEFAULT - TOTAL GROWTH BAR CHART ||============================== //

const options = [
    {
        label: 'Hari ini',
        value: 'today'
    },
    {
        label: 'Bulan Ini',
        value: 'thisMonth'
    },
    {
        label: 'Tahun Ini',
        value: 'thisYear'
    }
];

const TotalLineChartCard = ({ isLoading, data, groupBy, setGroupBy }) => {
    const theme = useTheme();
    const [anchorEl, setAnchorEl] = useState(null);

    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = (item) => {
        setGroupBy(item.value);

        setAnchorEl(null);
    };

    const chartConfiguration = {
        type: 'area',
        height: 383,
        options: {
            chart: {
                id: 'total-line-chart',
                sparkline: {
                    enabled: false
                },
                toolbar: {
                    show: false
                }
            },
            dataLabels: {
                enabled: false
            },
            yaxis: {
                labels: {
                    formatter(value, timestamp, opts) {
                        return value && toRupiah(value || 0, { formal: false, spaceBeforeUnit: true, floatingPoint: 0 });
                    }
                }
            },
            xaxis: {
                type: 'category',
                labels: {
                    formatter(value, timestamp, opts) {
                        let format = '';
                        if (groupBy === 'thisYear') format = 'MMM YY';
                        if (groupBy === 'thisMonth') format = 'DD MMM';
                        if (groupBy === 'today') format = 'LT';
                        return value && moment(value).format(format);
                    }
                }
            },
            markers: {
                size: 4,
                hover: {
                    size: 5
                }
            },
            tooltip: {
                theme: 'dark',
                fixed: {
                    enabled: false
                },
                x: {
                    show: false
                },
                y: {
                    show: false,
                    title: 'Ticket '
                },
                marker: {
                    show: false
                },
                // series,
                custom({ seriesIndex, dataPointIndex, w }) {
                    const data = w.globals.initialSeries[seriesIndex].data[dataPointIndex];

                    return `
                    <div style="padding:10px;text-align:center;background-color:#030229;color:white;border-radius:10px">
                    Total Data
                    <br/>
                    <b>${data.totalData}</b>
                    <br/>
                    <br/>
                    Total Transaksi
                    <br/>
                    <b>${toRupiah(data.y || 0, { formal: false, spaceBeforeUnit: true, floatingPoint: 0 })}</b>
                    </div>`;
                }
            },
            grid: {
                show: true
            }
        },
        series: [
            {
                data
            }
        ]
    };

    useEffect(() => {
        if (!isLoading) {
            const newOptionChart = {
                ...chartConfiguration.options,
                stroke: {
                    curve: 'smooth',
                    width: 3,
                    colors: ['#5BC4FF', '#FF5BEF']
                },
                fill: {
                    type: 'gradient',
                    gradient: {
                        shade: 'light',
                        type: 'horizontal',
                        shadeIntensity: 0,
                        opacityFrom: 0.7,
                        opacityTo: 0.2,
                        colorStops: [
                            {
                                offset: 0,
                                color: '#5BC4FF',
                                opacity: 0.4
                            },
                            {
                                offset: 100,
                                color: '#FF5BEF',
                                opacity: 0.4
                            }
                        ]
                    }
                }
            };

            ApexCharts.exec('total-line-chart', 'updateOptions', newOptionChart, animate);
        }
    }, [chartConfiguration.options, isLoading]);

    return (
        <>
            {isLoading ? (
                <SkeletonTotalGrowthBarChart />
            ) : (
                <MainCard>
                    <Grid container spacing={gridSpacing}>
                        <Grid item xs={12}>
                            <Grid container alignItems="center" justifyContent="space-between">
                                <Grid item>
                                    <Grid container direction="column" spacing={1}>
                                        <Grid item>
                                            <Typography variant="h4">
                                                Grafik Seluruh Order Berhasil{' '}
                                                {`${options.filter((item) => item.value === groupBy)[0].label}`}
                                            </Typography>
                                        </Grid>
                                    </Grid>
                                </Grid>
                                <Grid item>
                                    <MoreHorizOutlinedIcon
                                        fontSize="small"
                                        sx={{
                                            color: theme.palette.primary[200],
                                            cursor: 'pointer'
                                        }}
                                        aria-controls="menu-popular-card"
                                        aria-haspopup="true"
                                        onClick={handleClick}
                                    />
                                    <Menu
                                        id="menu-popular-card"
                                        anchorEl={anchorEl}
                                        keepMounted
                                        open={Boolean(anchorEl)}
                                        onClose={handleClose}
                                        variant="selectedMenu"
                                        anchorOrigin={{
                                            vertical: 'bottom',
                                            horizontal: 'right'
                                        }}
                                        transformOrigin={{
                                            vertical: 'top',
                                            horizontal: 'right'
                                        }}
                                    >
                                        {options.map((item) => (
                                            <MenuItem selected={item.value === groupBy} onClick={() => handleClose(item)}>
                                                {' '}
                                                {item.label}
                                            </MenuItem>
                                        ))}
                                    </Menu>
                                </Grid>
                            </Grid>
                        </Grid>
                        <Grid item xs={12}>
                            <Chart {...chartConfiguration} />
                        </Grid>
                    </Grid>
                </MainCard>
            )}
        </>
    );
};

TotalLineChartCard.propTypes = {
    isLoading: PropTypes.bool,
    data: PropTypes.array,
    groupBy: PropTypes.string,
    setGroupBy: PropTypes.func
};

export default TotalLineChartCard;
