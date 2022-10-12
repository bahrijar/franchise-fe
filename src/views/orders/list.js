import { useEffect, useRef, useState } from 'react';
import moment from 'moment';
import MUIDataTable from 'mui-datatables';
import MainCard from 'ui-component/cards/MainCard';
import { Avatar, Backdrop, Button, CircularProgress, Grid, IconButton } from '@mui/material';
import { URL_DOMAIN } from 'core/constant';
import { useNavigate } from 'react-router';
import { getOrderAll, getOrderBySeller } from 'services/order';
import useProfile from 'hooks/useProfile';
import toRupiah from 'utils/toRupiah';
import TextFieldCustom from 'ui-component/TextFieldCustom';
import { Close, SearchRounded } from '@mui/icons-material';

const ListOrderPage = () => {
    const searchRef = useRef();

    const [orders, setOrders] = useState([]);
    const [profile] = useProfile();
    const navigate = useNavigate();

    const [isLoading, setIsLoading] = useState(false);
    const [timer, setTimer] = useState(null);
    const [table, setTable] = useState({
        data: [],
        page: 0,
        limit: 10,
        count: 0,
        search: '',
        sort: '&sort=createdAt&direction=desc'
    });

    const getData = () => {
        console.log(profile);
        setIsLoading(true);
        if (profile.role === 'seller') {
            getOrderBySeller(
                { ...table, page: table.page + 1 },
                (result) => {
                    const { data, meta } = result;
                    const res = data.map((value) => {
                        value = {
                            ...value,
                            image: null,
                            name: value.Item.name,
                            buyer: value.User.name,
                            email: value.User.email,
                            statusPayment: value.statusPayment,
                            price: value.Item.price,
                            brand: value.Item.Brand.name,
                            status: value.status
                        };
                        return value;
                    });
                    setIsLoading(false);
                    setTable({ ...table, data: res, count: meta.pagination.total });
                },
                profile.id
            ).catch((err) => {
                console.log(err);
                setIsLoading(false);
            });
        } else {
            getOrderAll({ ...table, page: table.page + 1 }, (result) => {
                const { data, meta } = result;
                const res = data.map((value) => {
                    value = {
                        ...value,
                        image: null,
                        name: value.Item.name,
                        buyer: value.User.name,
                        email: value.User.email,
                        brand: value.Item.Brand.name
                    };
                    return value;
                });
                setIsLoading(false);
                setTable({ ...table, data: res, count: meta.pagination.total });
            }).catch((err) => {
                console.log(err);
                setIsLoading(false);
            });
        }
    };
    console.log(orders);
    useEffect(() => {
        getData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [table.page, table.limit, table.sort, table.search]);

    const edit = (id) => {
        console.log(id);
        navigate(`/app/orders/${id}`);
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

    return (
        <>
            {isLoading && (
                <Backdrop sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 9999999 }} open={isLoading}>
                    <CircularProgress color="inherit" />
                </Backdrop>
            )}
            <Grid container direction="row" justifyContent="space-between" rowGap={2}>
                <Grid item container xs={12} md={12} lg={6} alignItems="center" spacing={2}>
                    <Grid item xs={12} md={5} lg={5}>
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
                                switch (changedColumn) {
                                    case 'brand':
                                        setTable({
                                            ...table,
                                            sort: `&sort=Item.Brand.name&direction=${direction}`
                                        });
                                        break;
                                    case 'name':
                                        setTable({
                                            ...table,
                                            sort: `&sort=Item.${changedColumn}&direction=${direction}`
                                        });
                                        break;
                                    case 'email':
                                        setTable({
                                            ...table,
                                            sort: `&sort=User.${changedColumn}&direction=${direction}`
                                        });
                                        break;
                                    default:
                                        setTable({
                                            ...table,
                                            sort: `&sort=${changedColumn}&direction=${direction}`
                                        });
                                        break;
                                }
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
                                name: 'name',
                                label: 'Nama Barang',
                                options: {
                                    filter: true,
                                    sort: true
                                }
                            },
                            {
                                name: 'buyer',
                                label: 'Buyer',
                                options: {
                                    filter: true,
                                    sort: true
                                }
                            },
                            {
                                name: 'price',
                                label: 'Total Pembayaran',
                                options: {
                                    filter: true,
                                    sort: true,
                                    customBodyRender: (value, tableMeta) => <>{toRupiah(value + tableMeta.rowData[4])}</>
                                }
                            },
                            {
                                name: 'fee',
                                label: 'Biaya Layanan',
                                options: {
                                    filter: false,
                                    display: false
                                }
                            },
                            {
                                name: 'brand',
                                label: 'Brand',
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
                                name: 'statusPayment',
                                label: 'Jenis Pembayaran',
                                options: {
                                    filter: true,
                                    sort: true
                                }
                            },
                            {
                                name: 'status',
                                label: 'Status',
                                options: {
                                    filter: false
                                }
                            },
                            {
                                name: 'id',
                                label: 'Action',
                                options: {
                                    filter: false,
                                    display: profile.role === 'seller',
                                    customBodyRender: (value, tableMeta, updateValue) => (
                                        <>
                                            <Button variant="outlined" color="primary" sx={{ mr: 1 }} onClick={() => edit(value)}>
                                                Edit
                                            </Button>
                                        </>
                                    )
                                }
                            }
                        ]}
                    />
                </Grid>
            </Grid>
        </>
    );
};

export default ListOrderPage;
