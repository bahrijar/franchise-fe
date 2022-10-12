import { useEffect, useRef, useState } from 'react';
import moment from 'moment';
import MUIDataTable from 'mui-datatables';
import MainCard from 'ui-component/cards/MainCard';
import { Backdrop, Button, Chip, CircularProgress, Grid, IconButton, Tab, Tabs } from '@mui/material';
import { useNavigate } from 'react-router';
import { getWithdrawAll, updateWithdraw } from 'services/withdraw';
import toRupiah from 'utils/toRupiah';
import ModalWithdrawDetail from './components/ModalWithdraw';
import useProfile from 'hooks/useProfile';
import TextFieldCustom from 'ui-component/TextFieldCustom';
import { Close, SearchRounded } from '@mui/icons-material';
import { styled } from '@mui/system';

const StyledTabs = styled((props) => <Tabs {...props} TabIndicatorProps={{ children: <span className="MuiTabs-indicatorSpan" /> }} />)(
    ({ theme }) => ({
        '& .MuiTabs-indicator': {
            display: 'flex',
            justifyContent: 'center',
            backgroundColor: 'transparent',
            color: '#FAFA'
        },
        '& .MuiTabs-indicatorSpan': {
            width: '100%',
            backgroundColor: theme.palette.secondary.main
        }
    })
);

const StyledTab = styled((props) => <Tab disableRipple {...props} />)(({ theme }) => ({
    textTransform: 'none',
    fontWeight: theme.typography.fontWeightRegular,
    fontSize: theme.typography.pxToRem(15),
    marginRight: theme.spacing(1),
    color: theme.palette.grey[700],
    '&.Mui-selected': {
        color: theme.palette.secondary.main,
        fontWeight: 600
    },
    '&.Mui-focusVisible': {
        backgroundColor: 'rgba(100, 95, 228, 0.32)'
    }
}));

const WithdrawPage = () => {
    const navigate = useNavigate();

    const searchRef = useRef();

    const [isLoading, setIsLoading] = useState(false);

    const [profile] = useProfile();

    const [value, setValue] = useState('all');
    const [timer, setTimer] = useState(null);
    const [table, setTable] = useState({
        data: [],
        page: 0,
        limit: 10,
        count: 0,
        search: '',
        filterStatus: '',
        sort: '&sort=createdAt&direction=desc'
    });

    const [modal, setModal] = useState({
        isOpen: false,
        data: null
    });

    const getData = () => {
        setIsLoading(true);
        getWithdrawAll({ ...table, page: table.page + 1 }, (result) => {
            const { data, meta } = result;
            const res = data.map((value) => {
                value = {
                    ...value,
                    name: value.User.name,
                    email: value.User.email,
                    image: null
                };
                if (value.User.Upload != null) {
                    value.image = value.User.Upload.path;
                }
                return value;
            });
            setTable({ ...table, data: res, count: meta.pagination.total });
            setIsLoading(false);
        }).catch((err) => {
            console.log(err);
            setIsLoading(false);
        });
    };

    useEffect(() => {
        getData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [table.page, table.limit, table.sort, table.search, table.filterStatus]);

    const handleDetail = (id) => {
        const detail = table.data.find((item) => item.id === id);
        console.log(detail);
        setModal({
            ...modal,
            isOpen: true,
            data: detail
        });
    };

    const handleSubmit = (id, data) => {
        const { status, reason, media } = data;

        setIsLoading(true);

        const obj = {
            status,
            reason,
            image: media,
            id
        };

        updateWithdraw(obj, profile.jwt).then((res) => {
            if (res.status === 200) {
                setModal({
                    ...modal,
                    isOpen: false,
                    data: null
                });
                getData();
            }

            setIsLoading(false);
        });
    };

    const handleClickResetSearch = () => {
        setTable({
            ...table,
            search: ''
        });
        searchRef.current.value = '';
    };

    const handleChangeSearch = (event) => {
        clearTimeout(timer);
        const debouncer = setTimeout(() => {
            setTable({
                ...table,
                page: 0,
                search: `&filters[col][trxId]=${event.target.value}`
            });
        }, 1000);
        setTimer(debouncer);
    };

    const handleChangeTabs = (event, newValue) => {
        setValue(newValue);
        setTable({
            ...table,
            page: 0,
            limit: 10
        });

        switch (newValue) {
            case 'all':
                setTable({
                    ...table,
                    filterStatus: ''
                });
                break;
            case 'pending':
                setTable({
                    ...table,
                    filterStatus: '&filters[col][status]=Pengajuan Diproses'
                });
                break;
            case 'fail':
                setTable({
                    ...table,
                    filterStatus: '&filters[col][status]=Gagal'
                });
                break;
            case 'success':
                setTable({
                    ...table,
                    filterStatus: '&filters[col][status]=Berhasil'
                });
                break;
            default:
                break;
        }
    };

    return (
        <>
            <Backdrop sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 9999999 }} open={isLoading}>
                <CircularProgress color="inherit" />
            </Backdrop>{' '}
            <Grid container direction="row" justifyContent="space-between" rowGap={2}>
                <Grid item container xs={12} md={12} lg={9} alignItems="center" spacing={2}>
                    <Grid item xs={12} md={6} lg={6}>
                        <StyledTabs
                            value={value}
                            onChange={handleChangeTabs}
                            aria-label="secondary tabs example"
                            variant="scrollable"
                            scrollButtons
                            allowScrollButtonsMobile
                        >
                            <StyledTab value="all" label="Semua" />
                            <StyledTab value="pending" label="Pengajuan Diproses" />
                            <StyledTab value="fail" label="Gagal" />
                            <StyledTab value="success" label="Berhasil" />
                        </StyledTabs>
                    </Grid>
                    <Grid item xs={12} md={4} lg={4}>
                        <TextFieldCustom
                            placeholder="Cari nomor transaksi"
                            borderradius={30}
                            inputRef={searchRef}
                            style={{ width: '100% !important' }}
                            endAdornment={
                                table.search !== '' && table.search !== '&search=' ? (
                                    <IconButton onClick={handleClickResetSearch} aria-label="delete" size="small" color="error">
                                        <Close fontSize="inherit" />
                                    </IconButton>
                                ) : (
                                    <SearchRounded />
                                )
                            }
                            onChange={handleChangeSearch}
                        />
                    </Grid>
                </Grid>
            </Grid>
            <br />
            <Grid container spacing={2}>
                <Grid item xs={12} justifyItems="center" alignItems="center">
                    <MUIDataTable
                        data={table.data}
                        options={{
                            page: table.page,
                            limit: table.limit,
                            count: table.count,
                            filter: false,
                            download: false,
                            print: false,
                            viewColumns: false,
                            search: false,
                            elevation: 0,
                            selectableRows: 'none',
                            serverSide: true,
                            onTableChange: (action, tableState) => {
                                const rowsPerPage = tableState.rowsPerPage || 10;
                                const page = tableState.page || 0;
                                console.log(tableState);
                                if (action === 'changePage' || action === 'changeRowsPerPage') {
                                    setTable({
                                        ...table,
                                        page,
                                        limit: rowsPerPage
                                    });
                                }
                            },
                            onColumnSortChange: (changedColumn, direction) => {
                                setTable({
                                    ...table,
                                    sort: `&sort=${changedColumn}&direction=${direction}`
                                });
                            }
                        }}
                        columns={[
                            {
                                name: 'trxId',
                                label: 'Nomor Transaksi',
                                options: {
                                    filter: true,
                                    sort: true
                                }
                            },
                            {
                                name: 'createdAt',
                                label: 'Tanggal',
                                options: {
                                    filter: true,
                                    sort: true,
                                    customBodyRender: (value) => moment(value).format('MMM DD, YYYY HH:mm')
                                }
                            },
                            {
                                name: 'amount',
                                label: 'Jumlah',
                                options: {
                                    filter: true,
                                    sort: true,
                                    customBodyRender: (value) => toRupiah(value)
                                }
                            },
                            {
                                name: 'bankName',
                                label: 'Bank Tujuan',
                                options: {
                                    filter: true,
                                    sort: true
                                }
                            },
                            {
                                name: 'bankAccount',
                                label: 'Nomer Rekening Tujuan',
                                options: {
                                    filter: true,
                                    sort: true
                                }
                            },
                            {
                                name: 'email',
                                label: 'Email',
                                options: {
                                    filter: true,
                                    sort: true
                                }
                            },
                            {
                                name: 'status',
                                label: 'Status',
                                options: {
                                    filter: true,
                                    sort: true,
                                    customBodyRender: (value) =>
                                        // eslint-disable-next-line no-nested-ternary
                                        value === 'Berhasil' ? (
                                            <Chip
                                                label="Berhasil"
                                                sx={{ bgcolor: 'success.dark', color: 'background.paper', borderRadius: 2 }}
                                                size="small"
                                            />
                                        ) : value === 'Gagal' ? (
                                            <Chip
                                                label="Gagal"
                                                sx={{ bgcolor: 'error.main', color: 'background.paper', borderRadius: 2 }}
                                                size="small"
                                            />
                                        ) : (
                                            <Chip
                                                label="Pengajuan Diproses"
                                                sx={{ bgcolor: 'warning.main', borderRadius: 2 }}
                                                size="small"
                                            />
                                        )
                                }
                            },
                            {
                                name: 'id',
                                label: 'Action',
                                options: {
                                    filter: false,
                                    customBodyRender: (value) => (
                                        <>
                                            <Button variant="outlined" color="primary" sx={{ mr: 1 }} onClick={() => handleDetail(value)}>
                                                Detail
                                            </Button>
                                        </>
                                    )
                                }
                            }
                        ]}
                    />
                </Grid>
            </Grid>
            <ModalWithdrawDetail
                handleClose={() => setModal({ ...modal, isOpen: false, data: null })}
                modal={modal}
                handleSubmit={handleSubmit}
            />
        </>
    );
};

export default WithdrawPage;
